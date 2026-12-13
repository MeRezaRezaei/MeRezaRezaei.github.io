// Minimal structural view of the Swiper core instance — only the surface
// this app calls. (Swiper v14's vue-component instance type and the core
// class type are nominally incompatible on `controller` params; braiding
// through this interface keeps call sites type-safe without any-casts.)
export interface SwiperLike {
  activeIndex: number
  animating?: boolean
  slideTo(index: number, speed?: number): unknown
  slideNext(speed?: number): unknown
  slidePrev(speed?: number): unknown
  update(): unknown
}
