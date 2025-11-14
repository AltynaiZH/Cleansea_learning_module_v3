function sendStatement(verb, verbId, object, objectId) {
  try {
    const player  = GetPlayer();
    const uNamejs = player.GetVar("uName") || "Anonymous";
    const uEmailjsRaw = player.GetVar("uEmail") || "";
    const uEmailjs = uEmailjsRaw.startsWith("mailto:") ? uEmailjsRaw : "mailto:" + uEmailjsRaw;

    // 1) Point to your LRS (endpoint MUST end with a trailing slash)
    const conf = {
      "endpoint": "https://cleansea-module.lrs.io/xapi/",
      "auth": "Basic " + toBase64("a83ca7f0-2ae3-4052-baa4-c546f08a5be0:f2eb7e18-e258-439c-a9d4-c2a60b958485")
    };

    // 2) Apply the config to ADL wrapper
    ADL.XAPIWrapper.changeConfig(conf);

    // 3) Build the statement
    const statement = {
      "actor": {
        "name":  uNamejs,
        "mbox":  uEmailjs
      },
      "verb": {
        "id":      verbId,
        "display": { "en-US": verb }
      },
      "object": {
        "id":         objectId,
        "definition": { "name": { "en-US": object } }
      }
    };

    // 4) Send it
    const result = ADL.XAPIWrapper.sendStatement(statement);
  } catch (e) {
  }
}
