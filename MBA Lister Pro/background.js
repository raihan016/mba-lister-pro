chrome.runtime.onInstalled.addListener(async () => {

    await chrome.sidePanel.setPanelBehavior({

        openPanelOnActionClick: true

    });

    console.log("MBA Side Panel Pro Loaded");

});