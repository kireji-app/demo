Q("#notebook-section").innerHTML = EJAugustTopics["domain.html"]
Q("#domain-title").textContent = Q(`.task[data-hostname="${EJAugust.hostname}"]>.title`).textContent = document.title = EJAugust.title
Q(`meta[name="description"]`).setAttribute("content", EJAugust.descriptionMeta)
Q("#domain-css").innerHTML = EJAugust["domain.css"]
Q(`link[rel="canonical"]`).setAttribute("href", EJAugustTopics.canonicalURL)
Q("#footer-top").href = `${EJAugustTopics.canonicalURL}#top`