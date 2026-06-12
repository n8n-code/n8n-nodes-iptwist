import type { INodeProperties } from 'n8n-workflow';

export const mainDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Main"
					]
				}
			},
			"options": [
				{
					"name": "POST",
					"value": "POST",
					"action": "Geolocate a given IP address",
					"description": "Geolocate a given IP address",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "POST /",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Main"
					],
					"operation": [
						"POST"
					]
				}
			}
		},
		{
			"displayName": "Ip",
			"name": "ip",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "ip",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Main"
					],
					"operation": [
						"POST"
					]
				}
			}
		},
		{
			"displayName": "X IPTWIST TOKEN (Header)",
			"name": "security_apikeyauth",
			"type": "string",
			"default": "",
			"description": "API key for ApiKeyAuth (header: X-IPTWIST-TOKEN)",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"X-IPTWIST-TOKEN": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Main"
					],
					"operation": [
						"POST"
					]
				}
			}
		},
];
