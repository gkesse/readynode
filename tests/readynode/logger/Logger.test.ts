import Logger from '@readynode/logger/Logger';

describe('TestLogger', () => {
    it('Test_Log_Trace', () => {
        const DEF_MSG_LOG = 'Ceci est un message de tracede test.';

        const logSpy = jest.spyOn(console, 'log').mockImplementation(() => {});

        Logger.logTrace('Ceci est un message de tracede test.');

        expect(logSpy).toHaveBeenCalledWith(expect.stringContaining(DEF_MSG_LOG));
        logSpy.mockRestore();
    });

    it('Test_Log_Debug', () => {
        const DEF_MSG_LOG = 'Ceci est un message de debugde test.';

        const logSpy = jest.spyOn(console, 'log').mockImplementation(() => {});

        Logger.logDebug('Ceci est un message de debugde test.');

        expect(logSpy).toHaveBeenCalledWith(expect.stringContaining(DEF_MSG_LOG));
        logSpy.mockRestore();
    });

    it('Test_Log_Info', () => {
        const DEF_MSG_LOG = "Ceci est un message d'informationde test.";

        const logSpy = jest.spyOn(console, 'log').mockImplementation(() => {});

        Logger.logInfo("Ceci est un message d'informationde test.");

        expect(logSpy).toHaveBeenCalledWith(expect.stringContaining(DEF_MSG_LOG));
        logSpy.mockRestore();
    });

    it('Test_Log_Warn', () => {
        const DEF_MSG_LOG = "Ceci est un message d'avertissementde test.";

        const logSpy = jest.spyOn(console, 'log').mockImplementation(() => {});

        Logger.logWarn("Ceci est un message d'avertissementde test.");

        expect(logSpy).toHaveBeenCalledWith(expect.stringContaining(DEF_MSG_LOG));
        logSpy.mockRestore();
    });

    it('Test_Log_Error', () => {
        const DEF_MSG_LOG = "Ceci est un message d'erreurde test.";

        const logSpy = jest.spyOn(console, 'log').mockImplementation(() => {});

        Logger.logError("Ceci est un message d'erreurde test.");

        expect(logSpy).toHaveBeenCalledWith(expect.stringContaining(DEF_MSG_LOG));
        logSpy.mockRestore();
    });
});
