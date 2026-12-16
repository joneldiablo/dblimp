import type { PackageId, StoryDescriptor } from "./types";

import coreStories from "./stories/core/catalog";
import bs5Stories from "./stories/bs5/catalog";
import bs6ActionsStories from "./stories/bs6/actions/catalog";
import bs6ContainersStories from "./stories/bs6/containers/catalog";
import bs6FieldsStories from "./stories/bs6/fields/catalog";
import bs6NavigationStories from "./stories/bs6/navigation/catalog";
import bs6TablesStories from "./stories/bs6/tables/catalog";
import bs6DisplayStories from "./stories/bs6/display/catalog";
import cmsStories from "./stories/cms/catalog";
import editorStories from "./stories/editor/catalog";
import designSystemStories from "./stories/design-system/catalog";
import icomoonStories from "./stories/icomoon/catalog";
import floatingStories from "./stories/floating/catalog";
import splideStories from "./stories/splide/catalog";
import swiperStories from "./stories/swiper/catalog";
import dndStories from "./stories/dnd/catalog";
import chartjsStories from "./stories/chartjs/catalog";
import konvaStories from "./stories/konva/catalog";
import reactPdfStories from "./stories/react-pdf/catalog";
import tabulatorStories from "./stories/tabulator/catalog";
import youtubeStories from "./stories/youtube/catalog";

export const stories: StoryDescriptor[] = [
  ...coreStories,
  ...bs6ActionsStories,
  ...bs6ContainersStories,
  ...bs6FieldsStories,
  ...bs6NavigationStories,
  ...bs6TablesStories,
  ...bs6DisplayStories,
  ...designSystemStories,
  ...bs5Stories,
  ...cmsStories,
  ...editorStories,
  ...icomoonStories,
  ...floatingStories,
  ...splideStories,
  ...swiperStories,
  ...dndStories,
  ...chartjsStories,
  ...konvaStories,
  ...reactPdfStories,
  ...tabulatorStories,
  ...youtubeStories,
];

export const storyById = (id: string): StoryDescriptor | undefined =>
  stories.find((story) => story.id === id);

export const packageStoryGroups = (packageId: PackageId) => {
  const packageStories = stories.filter((story) => story.package === packageId);
  const folders = new Map<string, StoryDescriptor[]>();
  packageStories.forEach((story) => {
    const list = folders.get(story.folder) ?? [];
    list.push(story);
    folders.set(story.folder, list);
  });
  return Array.from(folders.entries()).map(([folder, entries]) => ({
    folder,
    stories: entries,
  }));
};

export default stories;
