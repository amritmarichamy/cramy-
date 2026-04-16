import { unsplashImage } from "./unsplashImage";

/** Last-resort hero when all other remote URLs fail. */
export const DEFAULT_COURSE_IMAGE = unsplashImage("photo-1498050108023-c5249f4df085");

const BY_CATEGORY = {
    "AI & ML": unsplashImage("photo-1677442135703-1787eea5ce01"),
    Security: unsplashImage("photo-1563013544-824ae1b704d3"),
    Data: unsplashImage("photo-1551288049-bebda4e38f71"),
    Web: unsplashImage("photo-1498050108023-c5249f4df085"),
    Cloud: unsplashImage("photo-1451187580459-43490279c0fa"),
    Design: unsplashImage("photo-1561070791-2526d30994b5"),
    Marketing: unsplashImage("photo-1533750516457-a7f992034fec"),
    "Soft Skills": unsplashImage("photo-1523240795612-9a054b0db644"),
    Business: unsplashImage("photo-1611974789855-9c2a0a7236a3"),
    Hardware: unsplashImage("photo-1518770660439-4636190af475"),
    Programming: unsplashImage("photo-1526374965328-7f61d4dc18c5"),
    Engineering: unsplashImage("photo-1593941707882-a5bba14938c7"),
    Science: unsplashImage("photo-1628595351029-c2bf17511435"),
    Social: unsplashImage("photo-1559757175-5700dde675bc"),
    Language: unsplashImage("photo-1523240795612-9a054b0db644"),
};

export function withCourseImage(course) {
    const raw = course.image;
    if (raw != null && String(raw).trim() !== "") return course;
    const cat = course.category || "";
    const image = BY_CATEGORY[cat] || DEFAULT_COURSE_IMAGE;
    return { ...course, image };
}
