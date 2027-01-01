Q("#notebook-section").innerHTML = EJAugustHome["domain.html"]
Q("#domain-title").textContent = Q(`.task[data-hostname="${EJAugust.hostname}"]>.title`).textContent = document.title = EJAugust.title
Q(`meta[name="description"]`).setAttribute("content", EJAugust.descriptionMeta)
Q("#domain-css").innerHTML = EJAugust["domain.css"]
Q(`link[rel="canonical"]`).setAttribute("href", EJAugustHome.canonicalURL)
Q("#footer-top").href = `${EJAugustHome.canonicalURL}#top`