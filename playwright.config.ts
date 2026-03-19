import { createDesktopProjects, createOneQAConfig } from 'one-automation';

export default createOneQAConfig({
  config: {
    testDir: './tests',
    projects: createDesktopProjects(),
  },
});
