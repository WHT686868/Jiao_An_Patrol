(function () {
  if (typeof mermaid === 'undefined') return;

  mermaid.initialize({
    startOnLoad: false,
    securityLevel: 'loose',
    theme: 'base',
    fontFamily: '"Microsoft YaHei", "PingFang SC", "Noto Sans SC", "Source Han Sans SC", sans-serif',
    themeVariables: {
      primaryColor: '#eef4fa',
      primaryTextColor: '#16212f',
      primaryBorderColor: '#174a7c',
      lineColor: '#5c6b7e',
      secondaryColor: '#f2f6fa',
      tertiaryColor: '#ffffff',
      clusterBkg: '#f7f9fb',
      clusterBorder: '#c3d0de',
      edgeLabelBackground: '#ffffff',
      fontSize: '14px',
      actorBkg: '#e8f0f8',
      actorBorder: '#174a7c',
      actorTextColor: '#16212f',
      signalColor: '#41546a',
      signalTextColor: '#16212f',
      labelBoxBkgColor: '#f2f6fa',
      labelBoxBorderColor: '#c3d0de',
      noteBkgColor: '#fbf2df',
      noteBorderColor: '#a86a12',
      noteTextColor: '#5e3a05',
      activationBkgColor: '#e8f0f8',
      activationBorderColor: '#174a7c',
      sequenceNumberColor: '#ffffff'
    },
    flowchart: {
      useMaxWidth: true,
      htmlLabels: true,
      curve: 'linear',
      padding: 14,
      nodeSpacing: 32,
      rankSpacing: 42
    },
    sequence: {
      useMaxWidth: true,
      actorMargin: 48,
      messageMargin: 36,
      mirrorActors: false,
      showSequenceNumbers: true,
      wrap: false
    },
    state: {
      useMaxWidth: true,
      nodeSpacing: 40,
      rankSpacing: 40
    }
  });

  mermaid.run({ querySelector: '.mermaid' }).catch(function (err) {
    console.error('Mermaid render error:', err);
  });
})();
