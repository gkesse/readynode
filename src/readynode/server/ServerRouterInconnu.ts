import ResourcePath from './ResourcePath';
import ServerResponseData from './ServerResponseData';
import ServerTemplate from './ServerTemplate';
import HomeController from './web/frontend/readydev/home/HomeController';

export default class ServerRouterInconnu {
    public static async onError(p_res: ServerResponseData): Promise<void> {
        const resource_path: ResourcePath = new ResourcePath('GET', 'localhost', 'readydev/path_resource_inconnu');
        const res: ServerResponseData = new ServerResponseData(resource_path);
        const template = new ServerTemplate(res.getResourcePath().getTemplateDir(), res.getResourcePath().getUrlHome(), {
            home: new HomeController(res)
        });
        await template.loadHtml();
        p_res.getResponseData().setHtml(404, template.getHtml());
    }

    public static async onInconnu(p_res: ServerResponseData): Promise<void> {
        p_res.getResponseData().setJson(
            404,
            JSON.stringify({
                status: 'error',
                message: 'La ressource demandee est introuvable.'
            })
        );
    }
}
