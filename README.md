# WorkFlow Office App

![license](https://img.shields.io/badge/license-MIT-blue.svg)

![preview](src/assets/wf-images/dashdoard.png)

> WorkFlow Office App is a modern React dashboard for managing companies, teams, members, tasks, and group chat flows in one place.

## Pages

- [Login](/)
- [OTP Verification](/otp)
- [Dashboard](/dashboard)
- [Tasks](/tasks)
- [Profile](/profile)
- [Create Company](/create-company)
- [Invite Users](/invite-users)
- [Join Company](/join-company)
- [Manage Members](/manage-members)
- [Groups](/groups)
- [Group Chat](/group-chat/:groupId)

## Screenshots

![Dashboard](src/assets/wf-images/dashdoard.png)
![Create Company](src/assets/wf-images/Create-Company.png)
![Invite Users](src/assets/wf-images/Invite-Users.png)
![Profile](src/assets/wf-images/profile.png)
![Tasks](src/assets/wf-images/Task.png)
![Create Group](src/assets/wf-images/create-grp.png)
![Groups](src/assets/wf-images/groups.png)
![Group Chat](src/assets/wf-images/chat-screeen.png)

## Tech Stack

- React 19 + Vite 8
- React Router DOM
- Tailwind CSS
- Framer Motion
- Lucide React Icons

## Quick Start

- Clone the repo: `git clone <your-repository-url>`
- Recommended: `Node.js v20.x` or newer
- Install: `npm install`
- Start dev server: `npm run dev`
- Build: `npm run build`
- Preview production build: `npm run preview`
- Open browser: `http://localhost:5173`

## Notes

- Authentication and app data are currently simulated with local storage.
- Role-based dashboard visibility is available for `owner`, `admin`, and `manager`.

## License

Distributed under the [MIT](LICENSE) license.
