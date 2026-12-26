function copyWithFallback(text) {
    const textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.setAttribute("readonly", "");
    textarea.style.position = "fixed";
    textarea.style.opacity = "0";
    document.body.appendChild(textarea);
    textarea.select();
    try {
        return document.execCommand("copy");
    } finally {
        textarea.remove();
    }
}

async function copyCode(button) {
    const code = button.parentElement.querySelector("code");
    if (!code) {
        return;
    }
    try {
        if (navigator.clipboard && window.isSecureContext) {
            await navigator.clipboard.writeText(code.textContent);
        } else if (!copyWithFallback(code.textContent)) {
            throw new Error("Copy command was rejected");
        }
        button.textContent = "Copied";
    } catch {
        button.textContent = "Copy failed";
    }
    window.setTimeout(() => {
        button.textContent = "Copy";
    }, 2000);
}

function addCopyButtons() {
    for (const pre of document.querySelectorAll("main pre")) {
        if (pre.querySelector(".copy-code-button")) {
            continue;
        }
        const button = document.createElement("button");
        button.type = "button";
        button.className = "copy-code-button";
        button.textContent = "Copy";
        button.setAttribute("aria-label", "Copy code to clipboard");
        button.addEventListener("click", () => copyCode(button));
        pre.appendChild(button);
    }
}

if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", addCopyButtons, { once: true });
} else {
    addCopyButtons();
}
