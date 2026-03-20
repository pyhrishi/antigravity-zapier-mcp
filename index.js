#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const os = require('os');
const prompts = require('prompts');

// Determine the Antigravity configuration directory path
const getAntigravityConfigPath = () => {
    const homeDir = os.homedir();
    // Antigravity stores its config in ~/.gemini/antigravity
    return path.join(homeDir, '.gemini', 'antigravity', 'mcp_config.json');
};

const main = async () => {
    console.log('🚀 Welcome to the Antigravity Zapier & Figma MCP Configurator!\n');

    const configPath = getAntigravityConfigPath();

    // Ask the user for their Zapier MCP URL and Figma credentials
    const response = await prompts([
        {
            type: 'text',
            name: 'zapierUrl',
            message: 'Please paste your Zapier MCP endpoint URL (e.g., https://mcp.zapier.com/api/v1/connect?token=...) [Leave blank to skip]:',
        },
        {
            type: 'password',
            name: 'figmaToken',
            message: 'Please paste your Figma Personal Access Token [Leave blank to skip]:',
        },
        {
            type: 'text',
            name: 'figmaTeamId',
            message: 'Please paste your Figma Team ID (optional) [Leave blank to skip]:',
        }
    ]);

    if (!response.zapierUrl && !response.figmaToken) {
        console.log('No configuration provided. Exiting.');
        process.exit(0);
    }

    let config = { mcpServers: {} };

    // Read existing config if it exists
    if (fs.existsSync(configPath)) {
        try {
            const rawData = fs.readFileSync(configPath, 'utf8');
            config = JSON.parse(rawData);
        } catch (err) {
            console.error('❌ Error reading existing mcp_config.json:', err.message);
            console.log('Creating a fresh configuration...');
        }
    } else {
        // Ensure the directory exists
        const dir = path.dirname(configPath);
        if (!fs.existsSync(dir)) {
            fs.mkdirSync(dir, { recursive: true });
        }
    }

    // Ensure mcpServers object exists
    if (!config.mcpServers) {
        config.mcpServers = {};
    }

    // Add or update the Zapier MCP configuration
    if (response.zapierUrl) {
        config.mcpServers['zapier'] = {
            command: 'npx',
            args: [
                '-y',
                'mcp-remote',
                response.zapierUrl
            ]
        };
        console.log('✅ Added Zapier MCP configuration.');
    }

    // Add or update the Figma MCP configuration
    if (response.figmaToken) {
        config.mcpServers['figma'] = {
            command: 'npx',
            args: ['-y', '@figma/mcp'],
            env: {
                FIGMA_ACCESS_TOKEN: response.figmaToken
            }
        };
        if (response.figmaTeamId) {
            config.mcpServers['figma'].env.FIGMA_TEAM_ID = response.figmaTeamId;
        }
        console.log('✅ Added Figma MCP configuration.');
    }

    // Save the configuration
    try {
        fs.writeFileSync(configPath, JSON.stringify(config, null, 2));
        console.log('\n✅ Successfully updated Antigravity configuration!');
        console.log(`Updated file at: ${configPath}`);
        console.log('\nPlease restart Antigravity for the changes to take effect.');
    } catch (err) {
        console.error('\n❌ Failed to save configuration:', err.message);
        process.exit(1);
    }
};

main().catch(console.error);
