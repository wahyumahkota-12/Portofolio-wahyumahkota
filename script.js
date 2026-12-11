
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");
const navItems = document.querySelectorAll(".nav-links a");
const sections = document.querySelectorAll("main section[id]");
const year = document.querySelector("#current-year");
const siteHeader = document.querySelector(".site-header");

if (year) {
    year.textContent = new Date().getFullYear();
}

if (siteHeader) {
    siteHeader.addEventListener("pointermove", (event) => {
        if (event.pointerType !== "mouse") {
            return;
        }

        const bounds = siteHeader.getBoundingClientRect();
        const horizontalPosition = ((event.clientX - bounds.left) / bounds.width) * 100;
        const verticalPosition = ((event.clientY - bounds.top) / bounds.height) * 100;

        siteHeader.style.setProperty("--nav-light-x", `${horizontalPosition}%`);
        siteHeader.style.setProperty("--nav-light-y", `${verticalPosition}%`);
    });

    siteHeader.addEventListener("pointerleave", () => {
        siteHeader.style.setProperty("--nav-light-x", "50%");
        siteHeader.style.setProperty("--nav-light-y", "0%");
    });
}

if (menuToggle && navLinks) {
    const closeMenu = () => {
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Buka menu navigasi");
        navLinks.classList.remove("is-open");
    };

    menuToggle.addEventListener("click", () => {
        const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
        menuToggle.setAttribute("aria-expanded", String(!isOpen));
        menuToggle.setAttribute("aria-label", isOpen ? "Buka menu navigasi" : "Tutup menu navigasi");
        navLinks.classList.toggle("is-open", !isOpen);
    });

    navItems.forEach((link) => {
        link.addEventListener("click", closeMenu);
    });

    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && menuToggle.getAttribute("aria-expanded") === "true") {
            closeMenu();
            menuToggle.focus();
        }
    });
}

const profileCord = document.querySelector(".profile-cord");
const cordHandle = document.querySelector(".cord-handle");
const profileCard = document.querySelector(".profile-card");

if (profileCard) {
    const profileBackdrop = document.createElement("div");
    profileBackdrop.className = "profile-backdrop";
    profileBackdrop.setAttribute("aria-hidden", "true");
    document.body.append(profileBackdrop);

    let profileExpanded = false;
    let profileAnimation;

    const animateProfileCard = (fromRect, toRect) => {
        if (profileAnimation) {
            profileAnimation.cancel();
        }

        const fromX = fromRect.left + fromRect.width / 2;
        const fromY = fromRect.top + fromRect.height / 2;
        const toX = toRect.left + toRect.width / 2;
        const toY = toRect.top + toRect.height / 2;
        const fromScaleX = fromRect.width / toRect.width;
        const fromScaleY = fromRect.height / toRect.height;
        const keyframes = [
            { translate: `${fromX - toX}px ${fromY - toY}px`, scale: `${fromScaleX} ${fromScaleY}` },
            { translate: "0px 0px", scale: "1 1" }
        ];

        if (typeof profileCard.animate === "function") {
            profileAnimation = profileCard.animate(keyframes, {
                duration: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 1 : 380,
                easing: "cubic-bezier(0.2, 0.75, 0.25, 1)"
            });
        }
    };

    const expandProfileCard = () => {
        if (profileExpanded) {
            return;
        }

        const startRect = profileCard.getBoundingClientRect();
        profileExpanded = true;
        profileCard.style.setProperty("--tilt-x", "0deg");
        profileCard.style.setProperty("--tilt-y", "0deg");
        profileCard.classList.add("is-expanded");
        profileCard.setAttribute("aria-expanded", "true");
        document.body.classList.add("profile-expanded");
        const endRect = profileCard.getBoundingClientRect();
        animateProfileCard(startRect, endRect);
        profileCard.focus({ preventScroll: true });
    };

    const collapseProfileCard = () => {
        if (!profileExpanded) {
            return;
        }

        const startRect = profileCard.getBoundingClientRect();
        profileExpanded = false;
        profileCard.classList.remove("is-expanded");
        profileCard.setAttribute("aria-expanded", "false");
        document.body.classList.remove("profile-expanded");
        const endRect = profileCard.getBoundingClientRect();
        animateProfileCard(startRect, endRect);
        profileCard.focus({ preventScroll: true });
    };

    profileCard.addEventListener("click", (event) => {
        if (event.target.closest(".profile-cord")) {
            return;
        }

        if (profileExpanded) {
            collapseProfileCard();
        } else {
            expandProfileCard();
        }
    });

    profileCard.addEventListener("keydown", (event) => {
        if ((event.key === "Enter" || event.key === " ") && event.target === profileCard) {
            event.preventDefault();
            if (profileExpanded) {
                collapseProfileCard();
            } else {
                expandProfileCard();
            }
        }
    });

    profileBackdrop.addEventListener("click", collapseProfileCard);
    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape") {
            collapseProfileCard();
        }
    });

    profileCard.addEventListener("pointermove", (event) => {
        if (profileExpanded || event.pointerType !== "mouse" || event.target.closest(".profile-cord")) {
            return;
        }

        const bounds = profileCard.getBoundingClientRect();
        const horizontalPosition = (event.clientX - bounds.left) / bounds.width;
        const verticalPosition = (event.clientY - bounds.top) / bounds.height;
        const rotateY = (horizontalPosition - 0.5) * 14;
        const rotateX = (0.5 - verticalPosition) * 10;

        profileCard.style.setProperty("--tilt-x", `${rotateX}deg`);
        profileCard.style.setProperty("--tilt-y", `${rotateY}deg`);
        profileCard.style.setProperty("--light-x", `${horizontalPosition * 100}%`);
        profileCard.style.setProperty("--light-y", `${verticalPosition * 100}%`);
    });

    profileCard.addEventListener("pointerleave", () => {
        if (profileExpanded) {
            return;
        }

        profileCard.style.setProperty("--tilt-x", "0deg");
        profileCard.style.setProperty("--tilt-y", "0deg");
        profileCard.style.setProperty("--light-x", "50%");
        profileCard.style.setProperty("--light-y", "0%");
    });
}

document.querySelectorAll(".project-card, .certificate-card").forEach((card) => {
    card.addEventListener("pointermove", (event) => {
        if (event.pointerType !== "mouse") {
            return;
        }

        const bounds = card.getBoundingClientRect();
        const horizontalPosition = ((event.clientX - bounds.left) / bounds.width) * 100;
        const verticalPosition = ((event.clientY - bounds.top) / bounds.height) * 100;

        card.style.setProperty("--light-x", `${horizontalPosition}%`);
        card.style.setProperty("--light-y", `${verticalPosition}%`);
    });

    card.addEventListener("pointerleave", () => {
        card.style.setProperty("--light-x", "50%");
        card.style.setProperty("--light-y", "0%");
    });
});

if (profileCord && cordHandle) {
    const defaultCordLength = 64;
    let activePointerId = null;
    let pointerStartX = 0;
    let pointerStartY = 0;
    let pullAngle = 0;
    let cordLength = defaultCordLength;

    const updateCord = () => {
        profileCord.style.setProperty("--pull-angle", `${pullAngle}deg`);
        profileCord.style.setProperty("--cord-length", `${cordLength}px`);
    };

    const resetCord = () => {
        activePointerId = null;
        pullAngle = 0;
        cordLength = defaultCordLength;
        profileCord.classList.remove("is-dragging");
        updateCord();
    };

    cordHandle.addEventListener("pointerdown", (event) => {
        event.preventDefault();
        activePointerId = event.pointerId;
        pointerStartX = event.clientX;
        pointerStartY = event.clientY;
        pullAngle = 0;
        cordLength = defaultCordLength;
        profileCord.classList.add("is-dragging");
        cordHandle.setPointerCapture(event.pointerId);
    });

    cordHandle.addEventListener("pointermove", (event) => {
        if (event.pointerId !== activePointerId) {
            return;
        }

        pullAngle = Math.max(-48, Math.min(48, (event.clientX - pointerStartX) * 0.9));
        cordLength = Math.max(42, Math.min(140, defaultCordLength + event.clientY - pointerStartY));
        updateCord();
    });

    const releasePointer = (event) => {
        if (event.pointerId === activePointerId) {
            resetCord();
        }
    };

    cordHandle.addEventListener("pointerup", releasePointer);
    cordHandle.addEventListener("pointercancel", releasePointer);

    cordHandle.addEventListener("keydown", (event) => {
        if (!event.key.startsWith("Arrow")) {
            return;
        }

        event.preventDefault();
        profileCord.classList.add("is-dragging");

        if (event.key === "ArrowLeft") {
            pullAngle = Math.max(-48, pullAngle - 8);
        } else if (event.key === "ArrowRight") {
            pullAngle = Math.min(48, pullAngle + 8);
        } else if (event.key === "ArrowUp") {
            cordLength = Math.max(42, cordLength - 8);
        } else if (event.key === "ArrowDown") {
            cordLength = Math.min(140, cordLength + 8);
        }

        updateCord();
    });

    cordHandle.addEventListener("keyup", (event) => {
        if (event.key.startsWith("Arrow")) {
            resetCord();
        }
    });

    cordHandle.addEventListener("blur", resetCord);
}

if ("IntersectionObserver" in window) {
    const sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (!entry.isIntersecting) {
                return;
            }

            navItems.forEach((link) => {
                if (link.getAttribute("href") === `#${entry.target.id}`) {
                    link.setAttribute("aria-current", "page");
                } else {
                    link.removeAttribute("aria-current");
                }
            });
        });
    }, { rootMargin: "-35% 0px -55% 0px" });

    sections.forEach((section) => sectionObserver.observe(section));
}

const revealItems = document.querySelectorAll("[data-reveal]");
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if ("IntersectionObserver" in window && !prefersReducedMotion) {
    document.documentElement.classList.add("has-reveal");

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("is-visible");
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });

    revealItems.forEach((item) => revealObserver.observe(item));
}

const siteIntro = document.querySelector("#site-intro");

if (siteIntro && !prefersReducedMotion) {
    const introCanvas = siteIntro.querySelector(".site-intro-particles");
    const introContext = introCanvas.getContext("2d");
    const skipIntro = siteIntro.querySelector(".site-intro-skip");
    const sampleCanvas = document.createElement("canvas");
    const sampleContext = sampleCanvas.getContext("2d", { willReadFrequently: true });

    if (introContext && sampleContext) {
        const sampleWidth = 520;
        const sampleHeight = 150;
        const particleSamples = [];
        const particles = [];
        const startTime = performance.now();
        let frameId;
        let resized = true;
        let introFinished = false;
        let viewWidth = 0;
        let viewHeight = 0;
        let pixelRatio = 1;
        let targetScale = 1;
        let centerY = 0;
        const handleResize = () => { resized = true; };

        sampleCanvas.width = sampleWidth;
        sampleCanvas.height = sampleHeight;
        sampleContext.clearRect(0, 0, sampleWidth, sampleHeight);
        sampleContext.fillStyle = "#fff";
        sampleContext.font = '800 108px "Manrope", Arial, sans-serif';
        sampleContext.textAlign = "center";
        sampleContext.textBaseline = "middle";
        sampleContext.fillText("WMR", sampleWidth / 2, sampleHeight / 2);

        const pixelData = sampleContext.getImageData(0, 0, sampleWidth, sampleHeight).data;
        for (let y = 0; y < sampleHeight; y += 6) {
            for (let x = 0; x < sampleWidth; x += 6) {
                if (pixelData[(y * sampleWidth + x) * 4 + 3] > 128) {
                    particleSamples.push({ x, y });
                }
            }
        }

        const sampleStride = Math.max(1, Math.ceil(particleSamples.length / 520));
        particleSamples.filter((_, index) => index % sampleStride === 0).forEach((sample, index) => {
            particles.push({
                x: Math.random(),
                y: Math.random(),
                z: (Math.random() - 0.5) * 900,
                targetX: sample.x - sampleWidth / 2,
                targetY: sample.y - sampleHeight / 2,
                velocityX: (sample.x - sampleWidth / 2) * 0.9 + (Math.random() - 0.5) * 90,
                velocityY: (sample.y - sampleHeight / 2) * 0.9 + (Math.random() - 0.5) * 90,
                velocityZ: 120 + Math.random() * 260,
                size: 0.8 + Math.random() * 1.2,
                hue: index % 5 === 0 ? 172 : 160 + Math.random() * 18
            });
        });

        const resizeIntro = () => {
            pixelRatio = Math.min(window.devicePixelRatio || 1, 1.5);
            viewWidth = window.innerWidth;
            viewHeight = window.innerHeight;
            introCanvas.width = Math.round(viewWidth * pixelRatio);
            introCanvas.height = Math.round(viewHeight * pixelRatio);
            introCanvas.style.width = `${viewWidth}px`;
            introCanvas.style.height = `${viewHeight}px`;
            targetScale = Math.min(viewWidth * 0.76 / sampleWidth, viewHeight * 0.34 / sampleHeight, 1);
            centerY = viewHeight * 0.43;
            resized = false;
        };

        const finishIntro = () => {
            if (introFinished) {
                return;
            }

            introFinished = true;
            window.cancelAnimationFrame(frameId);
            window.removeEventListener("resize", handleResize);
            if (siteIntro.contains(document.activeElement)) {
                document.querySelector("#hero-title").focus({ preventScroll: true });
            }
            document.documentElement.classList.remove("intro-active");
            siteIntro.classList.add("is-leaving");
            window.setTimeout(() => siteIntro.remove(), 500);
        };

        const drawFrame = (now) => {
            if (resized) {
                resizeIntro();
            }

            const elapsed = now - startTime;
            const formProgress = Math.min(1, elapsed / 1150);
            const gather = 1 - Math.pow(1 - formProgress, 3);
            const scatterProgress = Math.max(0, Math.min(1, (elapsed - 2050) / 850));
            const scatter = scatterProgress * scatterProgress;
            const rotationY = Math.sin(elapsed / 1200) * 0.12;
            const rotationX = Math.cos(elapsed / 1500) * 0.05;

            introContext.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
            introContext.clearRect(0, 0, viewWidth, viewHeight);

            particles.forEach((particle) => {
                let x = viewWidth * particle.x + (particle.targetX * targetScale - viewWidth * particle.x) * gather;
                let y = viewHeight * particle.y + (particle.targetY * targetScale - viewHeight * particle.y) * gather;
                let z = particle.z * (1 - gather);
                let alpha = Math.min(1, formProgress * 2.2);

                if (elapsed > 2050) {
                    x += particle.velocityX * scatter;
                    y += particle.velocityY * scatter;
                    z += particle.velocityZ * scatter;
                    alpha *= 1 - scatterProgress;
                }

                const rotatedX = x * Math.cos(rotationY) - z * Math.sin(rotationY);
                const rotatedZ = x * Math.sin(rotationY) + z * Math.cos(rotationY);
                const perspective = 700 / Math.max(180, 700 + rotatedZ);
                const projectedX = viewWidth / 2 + rotatedX * perspective;
                const projectedY = centerY + (y * Math.cos(rotationX) - rotatedZ * Math.sin(rotationX)) * perspective;

                introContext.beginPath();
                introContext.fillStyle = `hsla(${particle.hue}, 75%, 82%, ${alpha})`;
                introContext.shadowColor = "rgba(69, 189, 178, 0.8)";
                introContext.shadowBlur = 8 * perspective;
                introContext.arc(projectedX, projectedY, particle.size * perspective, 0, Math.PI * 2);
                introContext.fill();
            });

            introContext.shadowBlur = 0;
            if (elapsed >= 3100) {
                finishIntro();
                return;
            }

            frameId = window.requestAnimationFrame(drawFrame);
        };

        document.documentElement.classList.add("intro-active");
        window.addEventListener("resize", handleResize);
        skipIntro.addEventListener("click", finishIntro);
        frameId = window.requestAnimationFrame(drawFrame);
    } else {
        siteIntro.remove();
    }
}