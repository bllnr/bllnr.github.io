// Opens a demo page a link points to (a.wm-demo-link) in a viewer over the
// page. Without JavaScript, or with Ctrl/Cmd or a middle click, the link opens
// the demo in a new tab instead.
// In its own block, so its names don't clash with the page's other scripts.
{
    const viewer = document.createElement("dialog");
    viewer.className = "wm-demo-viewer";
    viewer.innerHTML = `
        <div class="wm-demo-viewer-bar">
            <span class="wm-demo-viewer-title"></span>
            <a class="wm-demo-viewer-open" target="_blank" rel="noopener">Open in a new tab ↗</a>
            <button type="button" class="wm-demo-viewer-close" aria-label="Close">&times;</button>
        </div>
        <iframe title=""></iframe>`;
    document.body.append(viewer);

    const frame = viewer.querySelector("iframe");
    const title = viewer.querySelector(".wm-demo-viewer-title");
    const openLink = viewer.querySelector(".wm-demo-viewer-open");

    for (const link of document.querySelectorAll("a.wm-demo-link")) {
        link.addEventListener("click", (event) => {
            if (event.ctrlKey || event.metaKey || event.shiftKey || event.button !== 0) return;
            event.preventDefault();
            const name = link.dataset.title ?? link.textContent.trim();
            title.textContent = name;
            frame.title = name;
            openLink.href = link.href;
            if (frame.getAttribute("src") !== link.getAttribute("href")) frame.src = link.getAttribute("href");
            viewer.showModal();
        });
    }

    viewer.querySelector(".wm-demo-viewer-close").addEventListener("click", () => viewer.close());
    // A click on the backdrop, outside the viewer, closes it too; Esc as well.
    viewer.addEventListener("click", (event) => {
        if (event.target === viewer) viewer.close();
    });
}
