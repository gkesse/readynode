import { Menu } from '@readynode/server/web/frontend/readydev/menu/Menu';

describe('TestServerReadydevMenu', () => {
    it('Test_Menu_Par_Defaut', () => {
        const menu = new Menu();
        expect(menu.getParent()).toBe(-1);
        expect(menu.getIndex()).toBe(-1);
        expect(menu.getName()).toBe('');
        expect(menu.getLabel()).toBe('');
        expect(menu.getTitle()).toBe('');
        expect(menu.getLink()).toBe('');
        expect(menu.getLinkNormalize()).toBe('');
        expect(menu.getLinkCode()).toBe('/readydev');
        expect(menu.getPage()).toBe('');
        expect(menu.isActive()).toBe(false);
    });

    it('Test_Menu_Creation', () => {
        const menu = new Menu(0, 1, 'NAME_MENU', 'LABEL_MENU', 'TITLE_MENU', 'LINK_MENU', 'PAGE_MENU', true);
        expect(menu.getParent()).toBe(0);
        expect(menu.getIndex()).toBe(1);
        expect(menu.getName()).toBe('NAME_MENU');
        expect(menu.getLabel()).toBe('LABEL_MENU');
        expect(menu.getTitle()).toBe('TITLE_MENU');
        expect(menu.getLink()).toBe('LINK_MENU');
        expect(menu.getLinkNormalize()).toBe('/LINK_MENU');
        expect(menu.getLinkCode()).toBe('/readydev/LINK_MENU');
        expect(menu.getPage()).toBe('PAGE_MENU');
        expect(menu.isActive()).toBe(true);
    });

    it('Test_Menu_Egalite', () => {
        const menu_ref = new Menu(0, 1, 'NAME_MENU', 'LABEL_MENU', 'TITLE_MENU', 'LINK_MENU', 'PAGE_MENU', true);
        const menu_all_equal = new Menu(0, 1, 'NAME_MENU', 'LABEL_MENU', 'TITLE_MENU', 'LINK_MENU', 'PAGE_MENU', true);

        expect(menu_ref.isEqual(menu_all_equal)).toBe(true);
    });

    it('Test_Menu_Difference', () => {
        const menu_ref = new Menu(0, 1, 'NAME_MENU', 'LABEL_MENU', 'TITLE_MENU', 'LINK_MENU', 'PAGE_MENU', true);

        const menu_diff_parent = new Menu(1, 1, 'NAME_MENU', 'LABEL_MENU', 'TITLE_MENU', 'LINK_MENU', 'PAGE_MENU', true);
        const menu_diff_index = new Menu(0, 2, 'NAME_MENU', 'LABEL_MENU', 'TITLE_MENU', 'LINK_MENU', 'PAGE_MENU', true);
        const menu_diff_name = new Menu(0, 1, 'NAME_DIFF', 'LABEL_MENU', 'TITLE_MENU', 'LINK_MENU', 'PAGE_MENU', true);
        const menu_diff_label = new Menu(0, 1, 'NAME_MENU', 'LABEL_DIFF', 'TITLE_MENU', 'LINK_MENU', 'PAGE_MENU', true);
        const menu_diff_title = new Menu(0, 1, 'NAME_MENU', 'LABEL_MENU', 'TITLE_DIFF', 'LINK_MENU', 'PAGE_MENU', true);
        const menu_diff_link = new Menu(0, 1, 'NAME_MENU', 'LABEL_MENU', 'TITLE_MENU', 'LINK_DIFF', 'PAGE_MENU', true);
        const menu_diff_page = new Menu(0, 1, 'NAME_MENU', 'LABEL_MENU', 'TITLE_MENU', 'LINK_MENU', 'PAGE_DIFF', true);
        const menu_diff_active = new Menu(0, 1, 'NAME_MENU', 'LABEL_MENU', 'TITLE_MENU', 'LINK_MENU', 'PAGE_MENU', false);

        expect(menu_ref.isEqual(menu_diff_parent)).toBe(false);
        expect(menu_ref.isEqual(menu_diff_index)).toBe(false);
        expect(menu_ref.isEqual(menu_diff_name)).toBe(false);
        expect(menu_ref.isEqual(menu_diff_label)).toBe(false);
        expect(menu_ref.isEqual(menu_diff_title)).toBe(false);
        expect(menu_ref.isEqual(menu_diff_link)).toBe(false);
        expect(menu_ref.isEqual(menu_diff_page)).toBe(false);
        expect(menu_ref.isEqual(menu_diff_active)).toBe(false);
    });

    it('Test_Menu_Egalite_Par_Params', () => {
        const menu_ref = new Menu(0, 1, 'NAME_MENU', 'LABEL_MENU', 'TITLE_MENU', 'LINK_MENU', 'PAGE_MENU', true);
        const menu_params_equal = new Menu(2, 3, 'NAME_MENU', 'LABEL_MENU', 'TITLE_MENU', 'LINK_MENU', 'PAGE_MENU', true);

        expect(menu_ref.isEqualByParams(menu_params_equal)).toBe(true);
    });

    it('Test_Menu_Difference_Par_Params', () => {
        const menu_ref = new Menu(0, 1, 'NAME_MENU', 'LABEL_MENU', 'TITLE_MENU', 'LINK_MENU', 'PAGE_MENU', true);

        const menu_diff_name = new Menu(2, 3, 'NAME_DIFF', 'LABEL_MENU', 'TITLE_MENU', 'LINK_MENU', 'PAGE_MENU', true);
        const menu_diff_label = new Menu(2, 3, 'NAME_MENU', 'LABEL_DIFF', 'TITLE_MENU', 'LINK_MENU', 'PAGE_MENU', true);
        const menu_diff_title = new Menu(2, 3, 'NAME_MENU', 'LABEL_MENU', 'TITLE_DIFF', 'LINK_MENU', 'PAGE_MENU', true);
        const menu_diff_link = new Menu(2, 3, 'NAME_MENU', 'LABEL_MENU', 'TITLE_MENU', 'LINK_DIFF', 'PAGE_MENU', true);
        const menu_diff_page = new Menu(2, 3, 'NAME_MENU', 'LABEL_MENU', 'TITLE_MENU', 'LINK_MENU', 'PAGE_DIFF', true);
        const menu_diff_active = new Menu(2, 3, 'NAME_MENU', 'LABEL_MENU', 'TITLE_MENU', 'LINK_MENU', 'PAGE_MENU', false);

        expect(menu_ref.isEqualByParams(menu_diff_name)).toBe(false);
        expect(menu_ref.isEqualByParams(menu_diff_label)).toBe(false);
        expect(menu_ref.isEqualByParams(menu_diff_title)).toBe(false);
        expect(menu_ref.isEqualByParams(menu_diff_link)).toBe(false);
        expect(menu_ref.isEqualByParams(menu_diff_page)).toBe(false);
        expect(menu_ref.isEqualByParams(menu_diff_active)).toBe(false);
    });
});
