import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';
import { projectDescription } from './resources/project';
import { analysisDescription } from './resources/analysis';
import { userDescription } from './resources/user';

export class Botify implements INodeType {
        description: INodeTypeDescription = {
                displayName: 'Botify',
                name: 'N8nDevBotify',
                icon: { light: 'file:./botify.png', dark: 'file:./botify.dark.png' },
                group: ['input'],
                version: 1,
                subtitle: '={{\$parameter["operation"] + ": " + \$parameter["resource"]}}',
                description: 'Botify Saas API',
                defaults: { name: 'Botify' },
                usableAsTool: true,
                inputs: [NodeConnectionTypes.Main],
                outputs: [NodeConnectionTypes.Main],
                credentials: [
                        {
                                name: 'N8nDevBotifyApi',
                                required: true,
                        },
                ],
                requestDefaults: {
                        baseURL: '={{\$credentials.url}}',
                        headers: {
                                Accept: 'application/json',
                                'Content-Type': 'application/json',
                        },
                },
                properties: [
		{
			"displayName": "Resource",
			"name": "resource",
			"type": "options",
			"noDataExpression": true,
			"options": [
				{
					"name": "Project",
					"value": "Project",
					"description": ""
				},
				{
					"name": "Analysis",
					"value": "Analysis",
					"description": ""
				},
				{
					"name": "User",
					"value": "User",
					"description": ""
				}
			],
			"default": ""
		},
		...projectDescription,
		...analysisDescription,
		...userDescription
                ],
        };
}
