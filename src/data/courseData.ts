import { chaptersPart1 } from './chaptersPart1';
import { chaptersPart2 } from './chaptersPart2';
import { CourseChapter, MermaidSpec } from '../types/course';

export const courseChapters: CourseChapter[] = [...chaptersPart1, ...chaptersPart2];

export const allDiagrams: Array<{
  chapterCode: string;
  chapterTitle: CourseChapter['title'];
  sectionNumber: string;
  diagram: MermaidSpec;
}> = courseChapters.flatMap((chapter) =>
  chapter.sections
    .filter((s) => Boolean(s.diagram))
    .map((s) => ({
      chapterCode: chapter.code,
      chapterTitle: chapter.title,
      sectionNumber: s.number,
      diagram: s.diagram!,
    })),
);

export const totalSectionsCount = courseChapters.reduce((sum, ch) => sum + ch.sections.length, 0);
