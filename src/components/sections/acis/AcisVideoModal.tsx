"use client";

import React, { useCallback, useEffect, useImperativeHandle, useRef } from "react";
import { X } from "lucide-react";
import { useLenis } from "@/components/animations/SmoothScroll";

export interface AcisVideoModalHandle {
  open: () => void;
  close: () => void;
}

export interface AcisVideoModalProps {
  ref?: React.Ref<AcisVideoModalHandle>;
  videoSrc?: string;
  title?: string;
}

let cachedDisplayTransitionSupport: boolean | undefined;

/**
 * Probes whether the browser animates discrete `display` transitions instead of
 * snapping to `display: none` immediately (e.g. Firefox 129+ parses the keyword
 * without animating it).
 */
function canTransitionDisplay(): boolean {
  if (cachedDisplayTransitionSupport !== undefined) {
    return cachedDisplayTransitionSupport;
  }
  if (
    typeof window === "undefined" ||
    !window.CSS?.supports?.("transition-behavior", "allow-discrete") ||
    !document.body
  ) {
    return false;
  }
  const probe = document.createElement("div");
  probe.style.cssText =
    "transition: display 1s allow-discrete !important; display: block;";
  document.body.appendChild(probe);
  getComputedStyle(probe).display;
  probe.style.display = "none";
  cachedDisplayTransitionSupport = getComputedStyle(probe).display === "block";
  probe.remove();
  return cachedDisplayTransitionSupport;
}

function supportsTopLayerExit(): boolean {
  return (
    typeof window !== "undefined" &&
    Boolean(window.CSS?.supports?.("overlay", "auto")) &&
    canTransitionDisplay()
  );
}

/**
 * Accessible top-layer video lightbox modal for the ACIS product overview film.
 */
export function AcisVideoModal({
  ref,
  videoSrc = "/videos/ACIS_Live_Network_Defense_Final.mp4",
  title = "ACIS Live Network Defense Overview Video",
}: AcisVideoModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const isClosingRef = useRef(false);
  const { stop, start } = useLenis();

  const pauseAndResetVideo = useCallback(() => {
    const video = videoRef.current;
    if (!video) return;
    video.pause();
    try {
      video.currentTime = 0;
    } catch {
      // Ignore if metadata has not loaded yet.
    }
  }, []);

  const requestClose = useCallback(async () => {
    const dialog = dialogRef.current;
    if (!dialog || !dialog.open || isClosingRef.current) return;

    // Pause audio/video immediately as soon as dismissal begins.
    videoRef.current?.pause();

    if (!supportsTopLayerExit()) {
      isClosingRef.current = true;
      dialog.setAttribute("data-closing", "");
      const animations = dialog.getAnimations({ subtree: true });
      if (animations.length > 0) {
        await Promise.race([
          Promise.allSettled(animations.map((animation) => animation.finished)),
          new Promise((resolve) => setTimeout(resolve, 400)),
        ]);
      }
      if (!dialog.hasAttribute("data-closing")) {
        isClosingRef.current = false;
        return;
      }
      dialog.removeAttribute("data-closing");
      isClosingRef.current = false;
    }

    if (dialog.open) {
      dialog.close();
    }
  }, []);

  const openModal = useCallback(() => {
    const dialog = dialogRef.current;
    const video = videoRef.current;
    if (!dialog) return;

    if (dialog.hasAttribute("data-closing")) {
      dialog.removeAttribute("data-closing");
      isClosingRef.current = false;
    }

    if (!dialog.open) {
      dialog.showModal();
    }

    stop();
    closeButtonRef.current?.focus();

    if (video) {
      try {
        video.currentTime = 0;
      } catch {
        // Ignore if metadata has not loaded yet.
      }
      video.muted = false;
      const playPromise = video.play();
      if (playPromise !== undefined) {
        playPromise.catch(() => {
          // If browser policy rejects unmuted autoplay, fall back to muted playback.
          if (!dialog.open) return;
          video.muted = true;
          void video.play().catch(() => {});
        });
      }
    }
  }, [stop]);

  useImperativeHandle(
    ref,
    () => ({
      open: openModal,
      close: () => {
        void requestClose();
      },
    }),
    [openModal, requestClose]
  );

  // Fallback light-dismiss for browsers without native <dialog closedby="any"> (e.g. Safari).
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if ("closedBy" in HTMLDialogElement.prototype) {
      return;
    }

    const isOutsideDialog = (e: PointerEvent) => {
      const rect = dialog.getBoundingClientRect();
      return (
        e.clientX < rect.left ||
        e.clientX > rect.right ||
        e.clientY < rect.top ||
        e.clientY > rect.bottom
      );
    };

    let pressedOutside = false;

    const handlePointerDown = (e: PointerEvent) => {
      pressedOutside = isOutsideDialog(e);
    };

    const handlePointerUp = (e: PointerEvent) => {
      if (pressedOutside && isOutsideDialog(e)) {
        pressedOutside = false;
        void requestClose();
      } else {
        pressedOutside = false;
      }
    };

    dialog.addEventListener("pointerdown", handlePointerDown);
    dialog.addEventListener("pointerup", handlePointerUp);

    return () => {
      dialog.removeEventListener("pointerdown", handlePointerDown);
      dialog.removeEventListener("pointerup", handlePointerUp);
    };
  }, [requestClose]);

  // Ensure video resources and scroll lock are cleaned up on unmount.
  useEffect(() => {
    const dialog = dialogRef.current;
    return () => {
      pauseAndResetVideo();
      if (dialog?.open) {
        dialog.close();
      }
      start();
    };
  }, [pauseAndResetVideo, start]);

  const handleCancel = (e: React.SyntheticEvent<HTMLDialogElement>) => {
    e.preventDefault();
    void requestClose();
  };

  const handleClose = () => {
    const dialog = dialogRef.current;
    if (dialog) {
      dialog.returnValue = "";
    }
    isClosingRef.current = false;
    pauseAndResetVideo();
    start();
  };

  return (
    <dialog
      ref={dialogRef}
      {...({ closedby: "any" } as Record<string, string>)}
      aria-label={title}
      onCancel={handleCancel}
      onClose={handleClose}
      onWheel={(e) => e.stopPropagation()}
      onTouchMove={(e) => e.stopPropagation()}
      className="acis-video-dialog m-auto w-[min(92vw,64rem)] max-w-[min(92vw,64rem)] max-h-[88dvh] overflow-hidden rounded-2xl border border-[#FF7700]/45 bg-[#0B0C0E] p-0 text-white shadow-[0_28px_90px_rgba(0,0,0,0.85),0_0_44px_rgba(255,119,0,0.14)] focus:outline-none"
    >
      <div className="relative w-full bg-[#0B0C0E]">
        <button
          ref={closeButtonRef}
          type="button"
          autoFocus
          onClick={() => {
            void requestClose();
          }}
          aria-label="Close video modal"
          className="absolute top-3 right-3 sm:top-4 sm:right-4 z-20 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-[#0B0C0E]/80 text-white/85 backdrop-blur-md transition-colors duration-200 hover:border-[#FF7700] hover:bg-[#14171D] hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF7700] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B0C0E] cursor-pointer"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>

        <video
          ref={videoRef}
          src={videoSrc}
          controls
          playsInline
          preload="metadata"
          aria-label={title}
          className="block w-full max-h-[85dvh] aspect-video object-contain bg-black"
        >
          Your browser does not support HTML5 video playback.
        </video>
      </div>
    </dialog>
  );
}

export default AcisVideoModal;
