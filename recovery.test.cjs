const test = require("node:test")
const assert = require("node:assert/strict")
const app = require("./build/recovery/" + require("./kireji.json").version + ".js")
const studio = "kireji.app"
const landing = app.proxy(studio,"/0/").head.Location
const model = app.decode(landing.split("/")[2])
const home = "home.levels.river-road.ejaugust.com"
const resources = ["river","sand","road","pegboard","insulation","grass","detail","detail2","concrete","chipboard","ground-transition","walls"]
const editor = model.app.kireji.editor

test("Studio tab counts, active and preview selection, ordering and empty state",()=>{
 for (const count of [0,1,2,5,12,3,1,0]) {
  for (const preview of count ? new Set([null,0,count-1]) : [null]) {
   const openTabs = resources.slice(0,count).map(name=>({host:home,componentName:name+".png",payload:0}))
   if (preview===0) openTabs.reverse()
   const expected = {openTabs,activeTabIndex:count ? count-1 : null,previewTabIndex:preview}
   editor["tab-group"]=expected
   const hash=app.encode(model)
   const decoded=app.decode(hash)
   assert.deepEqual(decoded.app.kireji.editor["tab-group"],expected)
   assert.equal(app.encode(decoded),hash)
  }
 }
})

test("Studio preserves inspection and switches among resource layouts",()=>{
 function page(host,componentName) {
  editor["tab-group"]={openTabs:[{host,componentName,payload:0}],activeTabIndex:0,previewTabIndex:null}
  return app.proxy(studio,"/0/"+app.encode(model)+"/").body
 }
 const domain=page(studio)
 for (const section of ["info-state-space","live-rid","info-inherited","studio-row"])
  assert.ok(domain.includes(section),section)
 assert.match(domain,/title="tool-bar"[^>]*>[\s\S]*?class="studio-owner">framework</)
 const image=page(home,"river.png")
 assert.match(image,/aria-label="Next image"/)
 assert.match(image,/download="river.png"/)
 assert.match(page(home,"level.gltf"),/class="studio-large"/)
 assert.match(page("soundtrack.river-road.ejaugust.com","chords.json"),/class="json-key"/)
})

test("Theme menu and encoded state agree for both desktop styles",()=>{
 const state=app.decode(landing.split("/")[2])
 const core=state.parts.core
 assert.equal(core.theme,"modern")
 assert.ok(!("era" in core))
 core["task-bar"].menu="opened"
 for(const theme of ["nostalgic","modern"]){
  core.theme=theme
  const hash=app.encode(state)
  const page=app.proxy(studio,"/0/"+hash+"/").body
  assert.ok(page.includes('<select id="theme-control"'))
  assert.ok(page.includes('<option value="'+theme+'" selected>'))
  assert.match(page,new RegExp('<body class="[^"]*\\b'+theme+'\\b'))
  assert.ok(!page.includes('id="era-control"'))
 }
})
