/** Clears the pointer lock a closing mobile menu can leave on the body. */
export function useMobileNavigation() {
    return () => {
        document.body.style.removeProperty('pointer-events');
    };
}
