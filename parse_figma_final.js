const fs = require('fs');
const filePath = 'C:/Users/HrishikeshSureshSaro/.gemini/antigravity/brain/a62b40cd-0215-40f7-85e9-3a933104f5b0/.system_generated/steps/45/output.txt';
const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));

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
    let line = '  '.repeat(indent) + '- ' + (node.name || 'Unnamed') + ' (' + node.id + ') [' + node.type + ']';
    if (node.type === 'TEXT') {
        line += ' CONTENT: "' + node.characters.replace(/\n/g, '\\n') + '"';
    }
    lines.push(line);
    if (node.children) {
        node.children.forEach(child => extractDetails(child, indent + 1));
    }
}

const contentNode = findNode(data.results.document, '5298:14131');
if (contentNode) {
    extractDetails(contentNode);
}
fs.writeFileSync('C:/Users/HrishikeshSureshSaro/Downloads/antigravity-zapier-mcp/figma_details.txt', lines.join('\n'));
