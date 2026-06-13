import type { INodeProperties } from 'n8n-workflow';

export const attendeesSigninsDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Attendees Signins"
					]
				}
			},
			"options": [
				{
					"name": "POST Signin",
					"value": "POST Signin",
					"action": "POST Signin",
					"description": "Create a new signin record",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/signin"
						}
					}
				},
				{
					"name": "DELETE Signin",
					"value": "DELETE Signin",
					"action": "Delete a signin record",
					"description": "Delete a signin record      \n",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/signin/{{$parameter[\"signinId\"]}}"
						}
					}
				},
				{
					"name": "GET Signin",
					"value": "GET Signin",
					"action": "Retrieve the information associated with a signin record",
					"description": "Retrieve the information associated with a signin record\n",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/signin/{{$parameter[\"signinId\"]}}"
						}
					}
				},
				{
					"name": "PUT Signin",
					"value": "PUT Signin",
					"action": "Update a signin record",
					"description": "Update a signin record\n",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/signin/{{$parameter[\"signinId\"]}}"
						}
					}
				},
				{
					"name": "GET Signins",
					"value": "GET Signins",
					"action": "Get signin info",
					"description": "Returns a list of signin objects sorted by signin ID descending.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/signins"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "POST /signin",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Attendees Signins"
					],
					"operation": [
						"POST Signin"
					]
				}
			}
		},
		{
			"displayName": "Dt",
			"name": "dt",
			"type": "number",
			"default": 1593409124.23,
			"description": "The original scan time in number of seconds since 1/1/1970 (GMT)",
			"routing": {
				"send": {
					"property": "dt",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Attendees Signins"
					],
					"operation": [
						"POST Signin"
					]
				}
			}
		},
		{
			"displayName": "Email",
			"name": "email",
			"type": "string",
			"default": "jqp@example.com",
			"description": "The person's email",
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
						"Attendees Signins"
					],
					"operation": [
						"POST Signin"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"type": "number",
			"default": 125,
			"description": "The record id",
			"routing": {
				"send": {
					"property": "id",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Attendees Signins"
					],
					"operation": [
						"POST Signin"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Name",
			"name": "name",
			"type": "string",
			"default": "John Q. Public",
			"description": "The person's name",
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
						"Attendees Signins"
					],
					"operation": [
						"POST Signin"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Phone",
			"name": "phone",
			"type": "string",
			"default": "(111)222-3333",
			"description": "The person's phone number",
			"routing": {
				"send": {
					"property": "phone",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Attendees Signins"
					],
					"operation": [
						"POST Signin"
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
						"Attendees Signins"
					],
					"operation": [
						"POST Signin"
					]
				}
			}
		},
		{
			"displayName": "DELETE /signin/{signinId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Attendees Signins"
					],
					"operation": [
						"DELETE Signin"
					]
				}
			}
		},
		{
			"displayName": "Signin ID",
			"name": "signinId",
			"required": true,
			"description": "The ID of the signin record to be deleted.",
			"default": 1,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Attendees Signins"
					],
					"operation": [
						"DELETE Signin"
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
						"Attendees Signins"
					],
					"operation": [
						"DELETE Signin"
					]
				}
			}
		},
		{
			"displayName": "GET /signin/{signinId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Attendees Signins"
					],
					"operation": [
						"GET Signin"
					]
				}
			}
		},
		{
			"displayName": "Signin ID",
			"name": "signinId",
			"required": true,
			"description": "The ID of the signin record to be retrieved.",
			"default": 1,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Attendees Signins"
					],
					"operation": [
						"GET Signin"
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
						"Attendees Signins"
					],
					"operation": [
						"GET Signin"
					]
				}
			}
		},
		{
			"displayName": "PUT /signin/{signinId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Attendees Signins"
					],
					"operation": [
						"PUT Signin"
					]
				}
			}
		},
		{
			"displayName": "Signin ID",
			"name": "signinId",
			"required": true,
			"description": "The ID of the signin record to be retrieved.",
			"default": 1,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Attendees Signins"
					],
					"operation": [
						"PUT Signin"
					]
				}
			}
		},
		{
			"displayName": "Dt",
			"name": "dt",
			"type": "number",
			"default": 1593409124.23,
			"description": "The original scan time in number of seconds since 1/1/1970 (GMT)",
			"routing": {
				"send": {
					"property": "dt",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Attendees Signins"
					],
					"operation": [
						"PUT Signin"
					]
				}
			}
		},
		{
			"displayName": "Email",
			"name": "email",
			"type": "string",
			"default": "jqp@example.com",
			"description": "The person's email",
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
						"Attendees Signins"
					],
					"operation": [
						"PUT Signin"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"type": "number",
			"default": 125,
			"description": "The record id",
			"routing": {
				"send": {
					"property": "id",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Attendees Signins"
					],
					"operation": [
						"PUT Signin"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Name",
			"name": "name",
			"type": "string",
			"default": "John Q. Public",
			"description": "The person's name",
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
						"Attendees Signins"
					],
					"operation": [
						"PUT Signin"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Phone",
			"name": "phone",
			"type": "string",
			"default": "(111)222-3333",
			"description": "The person's phone number",
			"routing": {
				"send": {
					"property": "phone",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Attendees Signins"
					],
					"operation": [
						"PUT Signin"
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
						"Attendees Signins"
					],
					"operation": [
						"PUT Signin"
					]
				}
			}
		},
		{
			"displayName": "GET /signins",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Attendees Signins"
					],
					"operation": [
						"GET Signins"
					]
				}
			}
		},
		{
			"displayName": "Less Than",
			"name": "less_than",
			"description": "Return signins with IDs less than this value.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "less_than",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Attendees Signins"
					],
					"operation": [
						"GET Signins"
					]
				}
			}
		},
		{
			"displayName": "Return Count",
			"name": "return_count",
			"description": "Return this many objects",
			"default": 100,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "return_count",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Attendees Signins"
					],
					"operation": [
						"GET Signins"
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
						"Attendees Signins"
					],
					"operation": [
						"GET Signins"
					]
				}
			}
		},
];
