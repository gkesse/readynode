import ServerResponseData from '@readynode/server/ServerResponseData';
import ServerTemplate from '@readynode/server/ServerTemplate';
import HomeController from '../home/HomeController';

export default class RouterFacadeReadydev {
    public static async onCallback(p_res: ServerResponseData): Promise<void> {
        const template = new ServerTemplate(p_res.getResourcePath().getTemplateDir(), p_res.getResourcePath().getUrlHome(), {
            home: new HomeController(p_res)
        });
        await template.loadHtml();
        p_res.getResponseData().setHtml(200, template.getHtml());
    }
}
