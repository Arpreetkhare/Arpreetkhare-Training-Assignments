import { HttpInterceptorFn } from '@angular/common/http';

export const tokenInterceptor: HttpInterceptorFn = (req, next) => {
  if(!req.url.includes('/users')){
    let headers = req.headers
    .set(
      "contentType","application/json"

    ).set(
      "bajaj-authorization-token",`${
        localStorage.getItem('token')
      }`
    )

    const modificationReq = req.clone({
      headers
    });
    return next(modificationReq);
    
  }
  return next(req);

};
