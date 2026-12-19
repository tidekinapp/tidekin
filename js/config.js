// Optional integrations. Everything here is OFF by default.
export const CONFIG = {
  // Fish photo identification service.
  // TIDEKIN does not include an identification model. To enable suggestions, point this
  // at a service you control that accepts a POST with multipart field "image" and returns:
  //   { "results": [ { "species": "Barramundi", "scientificName": "Lates calcarifer", "confidence": 0.82 } ] }
  // See README.md ("Fish photo identification") for details. Leave empty to disable.
  identifyEndpoint: '',
  identifyServiceName: '',

  // Weather fill-in uses Open-Meteo (free, no account or API key). Set to false to hide the button.
  weatherLookup: true,

  // Where "Send feedback" (Settings) sends messages. The user's own email app opens with the
  // message filled in; nothing is sent by TIDEKIN itself. Leave empty to hide the feedback card.
  feedbackEmail: 'tidekin.feedback@gmail.com',

  // Web3Forms access key (free, web3forms.com). When set, feedback is sent straight from the
  // app to the email above, without opening an email app. The key is public by design.
  feedbackFormKey: '1e2d7ce0-f6b6-4ee9-8cde-88655d6704cc',
};
