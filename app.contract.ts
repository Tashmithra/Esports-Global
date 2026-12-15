// app.contract.ts - what this app asks HighLevel for. The platform reads it (it is never run) to set the app's
// install settings and to build a release, so write plain literals only.
//   webhookEvents: HighLevel events the app listens for, e.g. 'ContactCreate'
//   pages:         custom pages shown in HighLevel: { path, name, mountPosition?, visibleOn? } (title works as an alias of name)
// No scopes here: the platform derives them from the ghl.call operation ids into app.scopes.json.
export default {
  webhookEvents: [],
  pages: [{ path: '/', name: 'Game Hub', mountPosition: 'SIDE_NAV', visibleOn: 'SUB_ACCOUNT' }]
}
