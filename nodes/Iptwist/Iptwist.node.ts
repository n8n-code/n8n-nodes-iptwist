import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';
import { mainDescription } from './resources/main';

export class Iptwist implements INodeType {
        description: INodeTypeDescription = {
                displayName: 'Iptwist',
                name: 'N8nDevIptwist',
                icon: { light: 'file:./iptwist.svg', dark: 'file:./iptwist.dark.svg' },
                group: ['input'],
                version: 1,
                subtitle: '={{\$parameter["operation"] + ": " + \$parameter["resource"]}}',
                description: 'Reliable, secure, simple IP geolocation API.',
                defaults: { name: 'Iptwist' },
                usableAsTool: true,
                inputs: [NodeConnectionTypes.Main],
                outputs: [NodeConnectionTypes.Main],
                credentials: [
                        {
                                name: 'N8nDevIptwistApi',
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
					"name": "Main",
					"value": "Main",
					"description": ""
				}
			],
			"default": ""
		},
		...mainDescription
                ],
        };
}
