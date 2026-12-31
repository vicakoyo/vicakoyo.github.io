"use strict";

/*
   Lightweight click-to-load YouTube facade.
   The poster stays in place until the visitor presses play.
   The iframe then loads from youtube-nocookie.com.
*/

(function () {

    const YT_EMBED_ORIGIN = "https://www.youtube-nocookie.com";


    function warmConnections() {

        if (warmConnections.done) {
            return;
        }

        warmConnections.done = true;

        [
            "https://www.youtube-nocookie.com",
            "https://www.google.com"
        ].forEach(href => {

            const link = document.createElement("link");
            link.rel = "preconnect";
            link.href = href;
            document.head.appendChild(link);

        });

    }


    class LiteYoutube extends HTMLElement {

        connectedCallback() {

            if (this.dataset.ready === "true") {
                return;
            }

            this.dataset.ready = "true";
            this.videoId = this.getAttribute("videoid") || "";

            const playLabel =
                this.getAttribute("playlabel") ||
                "Play video";

            let button = this.querySelector(".lite-youtube-play");

            if (!button) {

                button = document.createElement("button");
                button.type = "button";
                button.className = "lite-youtube-play";
                this.appendChild(button);

            }

            button.setAttribute("aria-label", playLabel);

            this.addEventListener(
                "pointerover",
                warmConnections,
                { once: true }
            );

            this.addEventListener(
                "focusin",
                warmConnections,
                { once: true }
            );

            button.addEventListener(
                "click",
                event => {

                    event.preventDefault();
                    this.activate();

                }
            );

        }


        activate() {

            if (
                this.classList.contains("is-playing") ||
                !this.videoId
            ) {
                return;
            }

            this.classList.add("is-playing");

            const iframe = document.createElement("iframe");

            iframe.src =
                YT_EMBED_ORIGIN +
                "/embed/" +
                encodeURIComponent(this.videoId) +
                "?autoplay=1&playsinline=1&rel=0&cc_load_policy=0&cc_lang_pref=none&iv_load_policy=3";

            iframe.title =
                this.getAttribute("playlabel") ||
                "YouTube video player";

            iframe.allow =
                "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture";

            iframe.allowFullscreen = true;
            iframe.referrerPolicy = "strict-origin-when-cross-origin";
            iframe.setAttribute("loading", "eager");

            this.appendChild(iframe);
            iframe.focus();

        }

    }


    if (!customElements.get("lite-youtube")) {
        customElements.define("lite-youtube", LiteYoutube);
    }

})();
