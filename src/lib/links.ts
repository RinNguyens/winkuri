/** Các đường dẫn GitHub của Winkuri: mọi nút GitHub trên web lấy từ đây. */
export const GITHUB = "https://github.com/RinNguyens/winkuri";
export const GITHUB_ISSUES = `${GITHUB}/issues`;
export const GITHUB_NEW_ISSUE = `${GITHUB}/issues/new`;
export const GITHUB_CHANGELOG = `${GITHUB}/commits/main`;
/** Đường dẫn tới mã nguồn một tệp trên nhánh main, để "Sửa trang này trên GitHub". */
export const githubSource = (path: string) => `${GITHUB}/blob/main/${path}`;
