import type {
        IAuthenticateGeneric,
        Icon,
        ICredentialType,
        INodeProperties,
} from 'n8n-workflow';

export class IptwistApi implements ICredentialType {
        name = 'N8nDevIptwistApi';

        displayName = 'Iptwist API';

        icon: Icon = { light: 'file:../nodes/Iptwist/iptwist.svg', dark: 'file:../nodes/Iptwist/iptwist.dark.svg' };

        documentationUrl = '';

        properties: INodeProperties[] = [
          {
                        displayName: 'Base URL',
                        name: 'url',
                        type: 'string',
                        default: '',
                        required: true,
                        placeholder: 'https://api.example.com',
                        description: 'The base URL of your Iptwist API server',
                },
                {
                        displayName: 'API Key',
                        name: 'apiKey',
                        type: 'string',
                        typeOptions: { password: true },
                        default: '',
                        required: false,
                },
        
        ];

  authenticate: IAuthenticateGeneric = {
                type: 'generic',
                properties: {
                        headers: {
                                'X-IPTWIST-TOKEN': '={{$credentials.apiKey}}',
                        },
                },
        };


}
