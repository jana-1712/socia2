
import { createTransport, Transporter } from 'nodemailer';

interface IMailjetConfig {
    host: string;
    port: number;
    user: string;
    pass: string;
    fromEmail: string;

}

export class NodemailerProvider {

    private readonly client: Transporter;

    private readonly fromEmail: string;

    constructor(config: IMailjetConfig) {

        this.client = createTransport({
            host: config.host,
            port: config.port,
            secure: false,
            auth: {
                user: config.user,
                pass: config.pass
            }
        });

        this.fromEmail = config.fromEmail;
    }

    async sendMail(email: string, subject: string, html: string) {

        await this.client.sendMail({
            from: {
         
                address: this.fromEmail
            },
            to: email,
            subject: subject,
            html: html
        });

    }
}
