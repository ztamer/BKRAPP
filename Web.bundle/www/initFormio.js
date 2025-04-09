var globalForm;

function getComponentName(components, classList) {
  if (!components) return '';
  for (var i = 0; i < components.length; i++) {
    var component = components[i];
    if (component.type === 'file') {
      var matchingClass = classList.find(function (cls) {
        return cls.includes(component.key);
      });
      if (matchingClass && matchingClass.startsWith('formio-component-') && matchingClass.endsWith(component.key)) {
        return component.key;
      }
    } else {
      var subComponents = component.components || component.columns;
      var result = getComponentName(subComponents, classList);
      if (result) return result;
    }
  }
  return '';
}

function setupFileHandlers() {
  document.querySelectorAll("[ref='fileBrowse']").forEach((element) => {
    const classList = Array.from(element.closest('.formio-component')?.classList || []);
    const componentName = getComponentName(window.formioData.components, classList);
    const clonedElement = element.cloneNode(true);

    element.parentNode.replaceChild(clonedElement, element);
    clonedElement.addEventListener('click', function () {
      if (window.ReactNativeWebView) {
        window.ReactNativeWebView.postMessage(JSON.stringify({
          eventType: 'file',
          event: { name: componentName }
        }));
      }
    });
  });
}

function setFile(event, file) {
  globalForm.getComponent(event.name).setValue([file]);
}

function initializeForm() {
  const formioElement = document.getElementById('formio');

  if (window.languageParam.toLowerCase() === "ar") {
    formioElement.setAttribute("dir",'rtl')
  }

  Formio.createForm(formioElement, window.formioData, {
    language: window.languageParam,
    noAlerts: true,
    i18n: {
      fr: window.frParam,
      en: window.enParam,
      ar: window.arParam
    }
  }).then(function (form) {
    globalForm = form;
    form.submission = window.submission;
    form.nosubmit = true;

    setupFormListeners(form);
    form.i18next.changeLanguage(window.languageParam);
    form.i18next.dir(window.languageParam);
  });

  formioElement.style.backgroundColor = window.bgColor;
  document.body.style.backgroundColor = window.bgColor;
}

function setupFormListeners(form) {
  form.on('submit', function (submission) {
    if (window.ReactNativeWebView) {
      window.ReactNativeWebView.postMessage(JSON.stringify({
        eventType: 'submit',
        submission
      }));
    }
  });

  form.on('resumeLoanProcess', function () {
    if (window.ReactNativeWebView) {
      window.ReactNativeWebView.postMessage(JSON.stringify({
        eventType: 'resumeLoanProcess'
      }));
    }
  });

  form.on('upload_documents', function (submission) {
    if (window.ReactNativeWebView) {
      window.ReactNativeWebView.postMessage(JSON.stringify({
        eventType: 'upload_documents',
        submission
      }));
    }
  });

  form.on('upload_contract', function (submission) {
    if (window.ReactNativeWebView) {
      window.ReactNativeWebView.postMessage(JSON.stringify({
        eventType: 'upload_contract',
        submission
      }));
    }
  });

  form.on('download_file_1', function (data) {
    if (window.ReactNativeWebView) {
      window.ReactNativeWebView.postMessage(JSON.stringify({
        eventType: 'download_file_1',
        data
      }));
    }
  });

  form.on('customEvent', function (data) {
    if (window.ReactNativeWebView) {
      window.ReactNativeWebView.postMessage(JSON.stringify({
        eventType: 'customEvent',
        data
      }));
    }
  });

  form.on('change', function (args) {
    try {
      if (args && args.data) {
        if (window.ReactNativeWebView) {
          window.ReactNativeWebView.postMessage(JSON.stringify({
            eventType: 'onChange',
            data: args.data
          }));
        }
      } else {
        console.warn("Change event args or data is undefined.");
      }
    } catch (error) {
      console.error("Error in onChange handler:", error);
    }
  });

  form.on('lastYearSchoolNameBottomSheet', function (data) {
    if (window.ReactNativeWebView) {
      window.ReactNativeWebView.postMessage(JSON.stringify({
        eventType: 'lastYearSchoolNameBottomSheet',
        data
      }));
    }
  });

  form.on('lastEducationLevelBottomSheet', function (data) {
    if (window.ReactNativeWebView) {
      window.ReactNativeWebView.postMessage(JSON.stringify({
        eventType: 'lastEducationLevelBottomSheet',
        data
      }));
    }
  });

  form.on('maritalStatusBottomSheet', function (data) {
    if (window.ReactNativeWebView) {
      window.ReactNativeWebView.postMessage(JSON.stringify({
        eventType: 'maritalStatusBottomSheet',
        data
      }));
    }
  });

  form.on('suppressBiometric', function (data) {
    if (window.ReactNativeWebView) {
      window.ReactNativeWebView.postMessage(JSON.stringify({
        eventType: 'suppressBiometric',
        data
      }));
    }
  });
}

window.onload = function () {
  Formio.registerPlugin(window.formIoPluginProperties, 'customPlugin');
  Formio.Components.setComponents(bankeriseCustom.default.components);
  Formio.Templates.current = bankeriseCustom.default.templates;
  Formio.setBaseUrl(window.formioBaseUrl);

  initializeForm();
  setupFileHandlers();
};
