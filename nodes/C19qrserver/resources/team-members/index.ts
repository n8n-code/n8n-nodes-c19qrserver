import type { INodeProperties } from 'n8n-workflow';

export const teamMembersDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Team Members"
					]
				}
			},
			"options": [
				{
					"name": "POST User",
					"value": "POST User",
					"action": "Create a user",
					"description": "Use this endpoint to create a team member (user) record",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/user"
						}
					}
				},
				{
					"name": "DELETE User",
					"value": "DELETE User",
					"action": "Delete a team member's user record",
					"description": "To preserve referential integrity in the database, the user account  will not be deleted from the database. Rather, the password will be set to the empty string, effectively preventing that user from logging in. Furthermore, all active sessions for that user will be deleted, as will any password reset tokens. \n",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/user/{{$parameter[\"userId\"]}}"
						}
					}
				},
				{
					"name": "GET User",
					"value": "GET User",
					"action": "Retrieve the information associated with a team member's user record",
					"description": "Retrieve the information associated with a user's account\n",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/user/{{$parameter[\"userId\"]}}"
						}
					}
				},
				{
					"name": "GET Users",
					"value": "GET Users",
					"action": "Retrieve the information associated with all team members' user records",
					"description": "Retrieve the information associated with all team members' user records\n",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/users"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "POST /user",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Team Members"
					],
					"operation": [
						"POST User"
					]
				}
			}
		},
		{
			"displayName": "Admin",
			"name": "admin",
			"type": "boolean",
			"default": true,
			"description": "If the user has admin privileges then the user will be able to create password reset requests on behalf of other users, and will also be able to view and edit  the data of other users.\n",
			"routing": {
				"send": {
					"property": "admin",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Team Members"
					],
					"operation": [
						"POST User"
					]
				}
			}
		},
		{
			"displayName": "Email",
			"name": "email",
			"type": "string",
			"default": "user@example.com",
			"description": "The email address of the user record you want to create",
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
						"Team Members"
					],
					"operation": [
						"POST User"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"type": "string",
			"default": "Jane Doe",
			"description": "The name of the user record you want to create",
			"routing": {
				"send": {
					"property": "name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Team Members"
					],
					"operation": [
						"POST User"
					]
				}
			}
		},
		{
			"displayName": "Read Only",
			"name": "read_only",
			"type": "boolean",
			"default": false,
			"description": "Not used in this version of the API. For future use.",
			"routing": {
				"send": {
					"property": "read_only",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Team Members"
					],
					"operation": [
						"POST User"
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
						"Team Members"
					],
					"operation": [
						"POST User"
					]
				}
			}
		},
		{
			"displayName": "DELETE /user/{userId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Team Members"
					],
					"operation": [
						"DELETE User"
					]
				}
			}
		},
		{
			"displayName": "User ID",
			"name": "userId",
			"required": true,
			"description": "The ID of the user record to be deleted.",
			"default": 1,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Team Members"
					],
					"operation": [
						"DELETE User"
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
						"Team Members"
					],
					"operation": [
						"DELETE User"
					]
				}
			}
		},
		{
			"displayName": "GET /user/{userId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Team Members"
					],
					"operation": [
						"GET User"
					]
				}
			}
		},
		{
			"displayName": "User ID",
			"name": "userId",
			"required": true,
			"description": "The ID of the user record to be retrieved.",
			"default": 1,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Team Members"
					],
					"operation": [
						"GET User"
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
						"Team Members"
					],
					"operation": [
						"GET User"
					]
				}
			}
		},
		{
			"displayName": "GET /users",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Team Members"
					],
					"operation": [
						"GET Users"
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
						"Team Members"
					],
					"operation": [
						"GET Users"
					]
				}
			}
		},
];
