// Some Home Screen installations open the exact page used to add the icon.
if (navigator.standalone || matchMedia('(display-mode: standalone)').matches) {
  const name = location.pathname.split('/').pop().split('.')[0];
  const theme = ['sunny','mint','night'].includes(name) ? name : 'sunny';
  location.replace('./?color='+theme);
}
