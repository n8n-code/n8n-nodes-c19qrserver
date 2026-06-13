import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';
import { authenticationDescription } from './resources/authentication';
import { attendeesSigninsDescription } from './resources/attendees-signins';
import { passwordsDescription } from './resources/passwords';
import { teamMembersDescription } from './resources/team-members';

export class C19qrserver implements INodeType {
        description: INodeTypeDescription = {
                displayName: 'C19qrserver',
                name: 'N8nDevC19qrserver',
                icon: { light: 'file:./c19qrserver.svg', dark: 'file:./c19qrserver.dark.svg' },
                group: ['input'],
                version: 1,
                subtitle: '={{\$parameter["operation"] + ": " + \$parameter["resource"]}}',
                description: 'COVID-19 Contact Tracing QR Code Sign-in Server API',
                defaults: { name: 'C19qrserver' },
                usableAsTool: true,
                inputs: [NodeConnectionTypes.Main],
                outputs: [NodeConnectionTypes.Main],
                credentials: [
                        {
                                name: 'N8nDevC19qrserverApi',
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
					"name": "Authentication",
					"value": "Authentication",
					"description": "Authentication-related endpoints"
				},
				{
					"name": "Attendees Signins",
					"value": "Attendees Signins",
					"description": "Endpoints related to attendees signing in on the premises"
				},
				{
					"name": "Passwords",
					"value": "Passwords",
					"description": "Endpoints related to changing and resetting passwords"
				},
				{
					"name": "Team Members",
					"value": "Team Members",
					"description": "Endpoints related to team member user accounts"
				}
			],
			"default": ""
		},
		...authenticationDescription,
		...attendeesSigninsDescription,
		...passwordsDescription,
		...teamMembersDescription
                ],
        };
}
