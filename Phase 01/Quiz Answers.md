1. the "==" is called "Loose Equality" and it will check if the two elements are equal after changing the type of the elements in a process called (type Coercion) while the "===" is called "Strict Equality" it will check both the type and the value.

2. Depndency Array in useEffect controlls when the effects will re-runs, when it leaved empty it will runs only once on mount.

3. By batching updates and changes, rather then re-rendering/re-writing the whole DOM, VDOM is a mirror of the real DOM and when you change something the VDOM will change not the real DOM then it will compare what change then batch those changes on the real DOM.
