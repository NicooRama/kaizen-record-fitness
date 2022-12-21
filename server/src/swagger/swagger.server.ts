export const servers = [
    {
        url: 'http://localhost:{port}',
        description: 'The Local API server',
        variables: {
            port: {
                default: '9616'
            }
        }
    },
    {
        url: 'http://nicolasrama.com:{port}',
        description: 'The Production API server',
        variables: {
            port: {
                default: '9616'
            }
        }
    }
]
