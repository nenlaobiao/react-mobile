
import { OssStaticUrl } from '@/config'
import { useAppStore } from "@/store/app"
export function cdn(url = '', cdnurl = '') {
  if (!url) return '';
  if (url.indexOf('http') === 0) {
    return url;
  }
  if (cdnurl === '') {
    let { info } = useAppStore()
    cdnurl = info.cdnurl;
  }
  return cdnurl + url;
};
// 静态资源地址
export function staticUrl(url = '', staticurl = '') {
  if (staticurl === '') {
    staticurl = OssStaticUrl;
  }
  if (staticurl !== 'local') {
    url = cdn(url, staticurl);
  }
  return url;
}