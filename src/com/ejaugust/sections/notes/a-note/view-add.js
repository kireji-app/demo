Q("#notebook-section").innerHTML = thisNote["domain.html"]
Q("#note-title").innerHTML = thisNote.title ?? "Untitled Note"
Q("#note-subtitle").innerHTML = thisNote.subtitle ?? ""
Q("#note-credit").innerHTML = thisNote["credit.html"]
Q("#domain-title").textContent = Q(`.task[data-hostname="${EJAugust.hostname}"]>.title`).textContent = document.title = EJAugust.title
Q(`meta[name="description"]`).setAttribute("content", EJAugust.descriptionMeta)
Q("#domain-css").innerHTML = EJAugust["domain.css"]
Q(`link[rel="canonical"]`).setAttribute("href", thisNote.canonicalURL)
Q("#footer-top").href = `${thisNote.canonicalURL}#top`
thisNote.hydrateView()