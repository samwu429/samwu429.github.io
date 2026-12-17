/**
 * What a course pack offers, read from course.json alone: question banks, glossaries and the review
 * files. Pages use it to leave out tools a pack does not have, such as the practice pages of a pack
 * built only from final review units, glossaries and a cheat sheet.
 * 课程包提供哪些内容，只看 course.json 判断：题库、术语表与各个复习文件。页面据此不显示课程包没有的工具，
 * 例如只有期末复习单元、术语表和速记的课程包就不显示刷题相关页面。
 *
 * Feature names / 功能名：
 *   practice   - some unit lists a question bank      / 至少一个单元有题库
 *   glossary   - some unit lists a glossary           / 至少一个单元有术语表
 *   cheatsheet - review.cheatsheet is set              / 有速记文件
 *   toolkit    - review.toolkit is set                 / 有答题工具箱文件
 *   overview   - review.overview is set                / 有课程总览文件
 */

const nonEmpty = (value) => typeof value === 'string' && value.length > 0;

export function courseFeatures(course) {
  const units = Array.isArray(course?.units) ? course.units.filter((unit) => unit && typeof unit === 'object') : [];
  const review = course?.review && typeof course.review === 'object' ? course.review : {};
  return {
    practice: units.some((unit) => nonEmpty(unit.practice)),
    glossary: units.some((unit) => nonEmpty(unit.glossary)),
    cheatsheet: nonEmpty(review.cheatsheet),
    toolkit: nonEmpty(review.toolkit),
    overview: nonEmpty(review.overview),
  };
}

/**
 * True when `features` has every feature named in `needs` (a name or a list of names); an item that
 * needs nothing is always offered.
 * features 具备 needs 中列出的全部功能时返回 true（needs 可为单个名称或名称数组）；不需要任何功能的项目总是显示。
 */
export function offers(features, needs) {
  const names = Array.isArray(needs) ? needs : needs ? [needs] : [];
  return names.every((name) => Boolean(features?.[name]));
}
