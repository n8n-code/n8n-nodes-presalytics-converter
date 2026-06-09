import type { INodeProperties } from 'n8n-workflow';

export const defaultDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					]
				}
			},
			"options": [
				{
					"name": "Svgconvert",
					"value": "Svgconvert",
					"action": "converts pptx file to svg image",
					"description": "converts pptx file to svg image",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/svgconvert"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "POST /svgconvert",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Svgconvert"
					]
				}
			}
		},
		{
			"displayName": "POST /svgconvert<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Svgconvert"
					]
				}
			}
		},
];
