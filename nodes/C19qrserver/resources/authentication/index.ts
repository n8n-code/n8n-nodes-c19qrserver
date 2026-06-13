import type { INodeProperties } from 'n8n-workflow';

export const authenticationDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Authentication"
					]
				}
			},
			"options": [
				{
					"name": "POST Login",
					"value": "POST Login",
					"action": "Log in to get an API token",
					"description": "Submit your email and password to get an API token",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/login"
						}
					}
				},
				{
					"name": "POST Logout",
					"value": "POST Logout",
					"action": "Log out",
					"description": "Log out by deleting your token off the server.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/logout"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "POST /login",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Authentication"
					],
					"operation": [
						"POST Login"
					]
				}
			}
		},
		{
			"displayName": "Email",
			"name": "email",
			"type": "string",
			"default": "aijaz@example.org",
			"routing": {
				"send": {
					"property": "email",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Authentication"
					],
					"operation": [
						"POST Login"
					]
				}
			}
		},
		{
			"displayName": "Password",
			"name": "password",
			"type": "string",
			"default": "hunter2",
			"routing": {
				"send": {
					"property": "password",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Authentication"
					],
					"operation": [
						"POST Login"
					]
				}
			}
		},
		{
			"displayName": "Source",
			"name": "source",
			"type": "options",
			"default": "iOS",
			"options": [
				{
					"name": "I OS",
					"value": "iOS"
				},
				{
					"name": "Android",
					"value": "android"
				},
				{
					"name": "Web",
					"value": "web"
				}
			],
			"routing": {
				"send": {
					"property": "source",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Authentication"
					],
					"operation": [
						"POST Login"
					]
				}
			}
		},
		{
			"displayName": "POST /logout",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Authentication"
					],
					"operation": [
						"POST Logout"
					]
				}
			}
		},
		{
			"displayName": "Token Header API Key",
			"name": "security_tokenheader",
			"type": "string",
			"default": "",
			"description": "Token to authorize requests.",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"token": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Authentication"
					],
					"operation": [
						"POST Logout"
					]
				}
			}
		},
];
