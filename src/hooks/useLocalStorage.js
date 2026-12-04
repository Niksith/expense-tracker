
import { useState, useEffect } from "react";

function useLocalStorage(key, initialValue, delay = 500) {
  // Store the current value in React state
  const [value, setValue] = useState(initialValue);

  // Track whether saved data has been loaded
  const [isLoaded, setIsLoaded] = useState(false);

  // Load saved data from localStorage
  useEffect(() => {
    try {
      const savedValue = window.localStorage.getItem(key);

      if (savedValue !== null) {
        setValue(JSON.parse(savedValue));
      }
    } catch (error) {
      console.error("Error loading localStorage:", error);
    } finally {
      setIsLoaded(true);
    }
  }, [key]);

  // Save data whenever the value changes
  useEffect(() => {
    // Wait until the saved data has loaded
    if (!isLoaded) return;

    // Debounce the storage operation
    const timeoutId = setTimeout(() => {
      try {
        window.localStorage.setItem(
          key,
          JSON.stringify(value)
        );
      } catch (error) {
        console.error("Error saving localStorage:", error);
      }
    }, delay);

    // Cancel previous timeout when value changes
    return () => clearTimeout(timeoutId);

  }, [key, value, delay, isLoaded]);

  // Return value and updater like useState
  return [value, setValue];
}

export default useLocalStorage;
