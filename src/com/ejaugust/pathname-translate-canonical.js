const { model } = _

if (!("com" in model))
 model.com = {}

if (!("ejaugust" in model.com))
 model.com.ejaugust = {}

model.com.ejaugust.scroller = 0

if (PATHNAME === "/") {

 // TODO: Improve hash abstraction.

 if (HASH !== "#top")
  model.com.ejaugust.sections = "home"

} else {

 const domains = PATHNAME.split("/").slice(1)

 if (domains[0] !== "notes" || !domains[1] || domains.length !== 2)
  throw "Unknown Canonical Path: " + PATHNAME

 const note = isNaN(domains[1]) ? EJAugust.canonicalLinks[domains[1]] : domains[1]

 if (!(note in EJAugustNotes))
  throw "Unknown Canonical Path: " + PATHNAME

 model.com.ejaugust.sections = {}
 model.com.ejaugust.sections.notes = note
}

return RID.toPath(_.modelToRID(model))