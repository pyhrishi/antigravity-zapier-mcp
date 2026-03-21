#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

const args = process.argv.slice(2);
if (args.length < 2) {
    console.error('Usage: parse-figma-mcp <input_json_file> <output_txt_file> [target_node_id]');
    console.log('Example: parse-figma-mcp output.txt figma_details.txt 5298:14131');
    process.exit(1);
}

const inputFilePath = path.resolve(args[0]);
const outputFilePath = path.resolve(args[1]);
const targetNodeId = args[2] || null;

if (!fs.existsSync(inputFilePath)) {
    console.error(`❌ Error: File not found at ${inputFilePath}`);
    process.exit(1);
}

let data;
try {
    data = JSON.parse(fs.readFileSync(inputFilePath, 'utf8'));
} catch (err) {
    console.error(`❌ Error parsing input JSON file: ${err.message}`);
    process.exit(1);
}

function findNode(node, id) {
    if (node.id === id) return node;
    if (node.children) {
        for (const child of node.children) {
            const found = findNode(child, id);
            if (found) return found;
        }
    }
    return null;
}

const lines = [];
function extractDetails(node, indent = 0) {
    let line =
        '  '.repeat(indent) +
        '- ' +
        (node.name || 'Unnamed') +
        ' (' +
        node.id +
        ') [' +
        node.type +
        ']';
    if (node.type === 'TEXT' && node.characters) {
        line += ' CONTENT: "' + node.characters.replace(/\n/g, '\\n') + '"';
    }
    lines.push(line);
    if (node.children) {
        node.children.forEach((child) => extractDetails(child, indent + 1));
    }
}

const rootNode = data.results && data.results.document ? data.results.document : data;
let contentNode = rootNode;

if (targetNodeId) {
    contentNode = findNode(rootNode, targetNodeId);
    if (!contentNode) {
        console.error(
            `❌ Node with target ID ${targetNodeId} not found in the provided JSON tree.`
        );
        process.exit(1);
    }
}

if (contentNode) {
    extractDetails(contentNode);
    fs.writeFileSync(outputFilePath, lines.join('\n'));
    console.log(`✅ Successfully extracted structural Figma context to ${outputFilePath}`);
} else {
    console.warn('⚠️ Warning: Could not find base node to parse in the valid JSON structure.');
}
