
import Mailjet from 'node-mailjet';

interface IMailjetCongig{
    apiKey:string;
    apiSecret:string;
    fromEmail:string;
    fromName:string;
}
export class MailjetProvider {
    private client:Mailjet;
     private fromEmail:string;
    private  fromName:string;
    constructor(config:IMailjetCongig) {
        this.client = new Mailjet({
            apiKey: config.apiKey,
            apiSecret: config.apiSecret
        });

        this.fromName = config.fromName;
        this.fromEmail = config.fromEmail;
    }

    async sendMail(email:string, subject:string, html:string) {
     await this.client.post('send', { version: 'v3.1' }).request({
                Messages: [
                    {
                        From: {
                            Email: this.fromEmail,
                            Name: this.fromName
                        },
                        To: [
                            {
                                Email: email
                            }
                        ],
                        Subject: subject,
                        HTMLPart: html
                    }
                ]
            });
    }
}
