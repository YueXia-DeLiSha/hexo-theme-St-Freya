// Modified by YueXia-DeLiSha
hexo.on('ready', () => {
    const { version } = require('../../package.json')
    const logo = `
   #### #####    ##### ####  ##### #   #  ###
  #       #      #     #   # #      # #  #   #
   ###    #      ####  ####  ###     #   #####
      #   #      #     #  #  #       #   #   #
  ####    #      #     #   # #####   #   #   #
    `.replace(/#/g, '●')
    const message = `
  \x1b[38;5;45m=====================[ Hexo Theme - St Freya ]======================\x1b[0m
  \x1b[38;5;45m${logo}\x1b[0m
                         \x1b[38;5;45m version: ${version}\x1b[0m
  \x1b[38;5;45m====================================================================\x1b[0m
    \x1b[38;5;45mGitHub: https://github.com/YueXia-DeLiSha/hexo-theme-St-Freya\x1b[0m
    \x1b[38;5;45mBased on Solitude: https://github.com/everfu/hexo-theme-solitude\x1b[0m
  `
    hexo.log.info(message)
})
