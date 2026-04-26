## Backend
### Routers
- Don't push too much logic or endpoints callback implementation in the routers, use controllers or users instead.

### Controller
- When you create a new function, use lovlagger of core/logger to log. Use other controllers as example.

## Frontend
### Components creation
- Use a file per component
- Create always the component inside of a folder with the same name
- Before create a component, verify if you can reuse an existing component of the project or of @consus/react-ui or @consus/react-ui-forms packages.
- Create a .stories file for each component.
- Use styled-components for styling the components.
- Use @consus/react-ui-forms for forms.
- Use @consus/react-ui for UI components.
