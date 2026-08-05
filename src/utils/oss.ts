
import { OssStaticUrl } from '@/config'
export function cdn (url = '', cdnurl = '') {
  if (!url) return '';
  if (url.indexOf('http') === 0) {
    return url;
  }
  if (cdnurl === '') {
    cdnurl = OssStaticUrl;
  }
  return cdnurl + url;
};
