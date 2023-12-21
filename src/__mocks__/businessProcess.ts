export const reject = {
  key: 'REJECT',
  components: [
    {
      key: 'content',
      label: 'Content',
      input: false,
      tag: 'div',
      attrs: [
        {
          value: '',
          attr: '',
        },
      ],
      className: 'alert alert-danger',
      content: 'rejected',
      type: 'htmlelement',
      $$hashKey: 'object:3742',
      hideLabel: true,
      tags: [],
      conditional: {
        show: '',
        when: null,
        eq: '',
      },
      properties: {},
    },
  ],
  display: 'form',
  page: 0,
  numPages: 2,
};
export const pause = {
  key: 'PAUSE',
  components: [
    {
      key: 'content',
      label: 'Content',
      input: false,
      tag: 'div',
      attrs: [
        {
          value: '',
          attr: '',
        },
      ],
      className: 'alert alert-primary',
      content: 'in progress',
      type: 'htmlelement',
      $$hashKey: 'object:3742',
      hideLabel: true,
      tags: [],
      conditional: {
        show: '',
        when: null,
        eq: '',
      },
      properties: {},
    },
  ],
  display: 'form',
  page: 0,
  numPages: 2,
};
export const complete = {
  key: 'COMPLETE',
  components: [
    {
      key: 'content',
      label: 'Content',
      input: false,
      tag: 'div',
      attrs: [
        {
          value: '',
          attr: '',
        },
      ],
      className: 'alert alert-success',
      content: 'Completed',
      type: 'htmlelement',
      $$hashKey: 'object:3742',
      hideLabel: true,
      tags: [],
      conditional: {
        show: '',
        when: null,
        eq: '',
      },
      properties: {},
    },
  ],
  display: 'form',
  page: 0,
  numPages: 2,
};
const form = {
  key: 'wizardCredit',
  display: 'form',
  type: 'form',
  components: [
    {
      label: 'Dernière fiche de paie',
      tableView: false,
      storage: 'base64',
      webcam: false,
      fileTypes: [
        {
          label: '',
          value: '',
        },
      ],
      validate: {
        unique: false,
        multiple: false,
      },
      key: 'derniereFicheDePaie',
      type: 'file',
      input: true,
    },
    {
      label: 'Attestation de salaire',
      tableView: false,
      storage: 'base64',
      webcam: false,
      fileTypes: [
        {
          label: '',
          value: '',
        },
      ],
      validate: {
        unique: false,
        multiple: false,
      },
      key: 'upload',
      type: 'file',
      input: true,
    },
  ],
};
const list = {
  header: {
    statusCode: '000',
    errorMsg: '',
    key: '',
    description: 'Success',
    providerCode: '03',
    providerDescription: 'BankErise',
    messageType: '',
  },
  body: {
    type: 'OBJECT_RESPONSE',
    result: {
      instances: [
        {
          processIds: '1fae489a-070f-11e9-a85e-0242ac110002',
          formData: { form, data: {} },
          actionStatus: 'WAITING',
        },
        {
          processIds: '1fae489a-070f-11e9-a85e-0242ac110052',
          formData: { form: pause, data: {} },
          actionStatus: 'PROCESSING',
        },
        {
          processIds: '1fae489a-070f-11e9-a85e-0242ac110062',
          formData: { form: complete, data: {} },
          actionStatus: 'FINISHED',
        },
        {
          processIds: '1fae489a-070f-11e9-a85e-0242ac115062',
          formData: { form: reject, data: {} },
          actionStatus: 'FINISHED',
        },
      ],
    },
  },
};
const taskWizard = {
  header: {
    statusCode: '000',
    errorMsg: '',
    key: '',
    description: 'Success',
    providerCode: '03',
    providerDescription: 'BankErise',
    messageType: '',
  },
  body: {
    type: 'OBJECT_RESPONSE',
    result: {
      processInstanceId: 'dca4721f-6a38-11ec-8cd6-52ef8d6dc5a6',
      formData: {
        formMetaData: JSON.stringify(form),
      },
      state: 'WAITING',
      startDate: '2021-12-31',
      message: 'Please complete your Task.',
    },
  },
};
const continueWizard = {
  header: {
    statusCode: '000',
    errorMsg: '',
    key: '',
    description: 'Success',
    providerCode: '03',
    providerDescription: 'BankErise',
    messageType: '',
  },
  body: {
    type: 'OBJECT_RESPONSE',
    result: {
      processId: '1fae489a-070f-11e9-a85e-0242ac110003',
      formData: { form: pause, data: [] },
      actionStatus: 'PAUSE',
    },
  },
};
const getDetails = {
  header: {
    statusCode: '000',
    errorMsg: '',
    key: '',
    description: 'Success',
    providerCode: '03',
    providerDescription: 'BankErise',
    messageType: '',
  },
  body: {
    type: 'OBJECT_RESPONSE',
    result: {
      tasks: [
        {
          formMetaData:
            '{"components":[{"key":"content","label":"Content","input":false,"tag":"p","attrs":[{"value":"","attr":""}],"className":"","content":"Que ce soit pour votre logement, consommation ou moyen de transport. Calculez le montant de vos mensualites en partant de la base de montant\\nemprunte et la duree du pret pour financer tous vos projets d\'avenir. En quelques instants, vous pouvez envoyer votre demande de credit","type":"htmlelement","$$hashKey":"object:195","hideLabel":true,"tags":[],"conditional":{"show":"","when":null,"eq":""},"properties":{},"placeholder":"","prefix":"","customClass":"","suffix":"","multiple":false,"defaultValue":null,"protected":false,"unique":false,"persistent":false,"hidden":false,"clearOnHide":true,"refreshOn":"","redrawOn":"","tableView":false,"modalEdit":false,"dataGridLabel":false,"labelPosition":"top","description":"","errorLabel":"","tooltip":"","tabindex":"","disabled":false,"autofocus":false,"dbIndex":false,"customDefaultValue":"","calculateValue":"","calculateServer":false,"widget":null,"attributes":{},"validateOn":"change","validate":{"required":false,"custom":"","customPrivate":false,"strictDateValidation":false,"multiple":false,"unique":false},"overlay":{"style":"","left":"","top":"","width":"","height":""},"allowCalculateOverride":false,"encrypted":false,"showCharCount":false,"showWordCount":false,"allowMultipleMasks":false,"addons":[],"id":"enzrrnw"},{"label":"Choisissez votre crédit","labelPosition":"top","labelWidth":30,"labelMargin":3,"optionsLabelPosition":"top","description":"","tooltip":"","customClass":"","tabindex":"","inline":true,"hidden":false,"hideLabel":false,"autofocus":false,"disabled":false,"tableView":true,"modalEdit":false,"values":[{"value":"consumption","label":"Consumption","shortcut":"","icon":"fa fa-shopping-cart"},{"value":"immovable","label":"Immovable","shortcut":"","icon":"fa fa-home"},{"value":"car","label":"Car","shortcut":"","icon":"fa fa-car"}],"dataType":"","persistent":true,"protected":false,"dbIndex":false,"encrypted":false,"redrawOn":"","clearOnHide":true,"customDefaultValue":"","calculateValue":"","calculateServer":false,"allowCalculateOverride":false,"validate":{"required":false,"onlyAvailableItems":false,"customMessage":"","custom":"","customPrivate":false,"json":"","strictDateValidation":false,"multiple":false,"unique":false},"errorLabel":"","key":"choice","tags":[],"properties":{},"customConditional":"","conditional":{"json":"","show":null,"when":null,"eq":""},"logic":[],"attributes":{},"overlay":{"style":"","page":"","left":"","top":"","width":"","height":""},"type":"radio","input":true,"$$hashKey":"object:173","lockKey":true,"placeholder":"","prefix":"","suffix":"","multiple":false,"unique":false,"refreshOn":"","dataGridLabel":false,"widget":null,"validateOn":"change","showCharCount":false,"showWordCount":false,"allowMultipleMasks":false,"inputType":"radio","fieldSet":false,"id":"edwgqdh","defaultValue":""},{"label":".","labelPosition":"top","widget":"choicesjs","labelWidth":"","labelMargin":"","placeholder":"","description":"","tooltip":"","customClass":"","tabindex":"","hidden":false,"hideLabel":true,"uniqueOptions":false,"autofocus":false,"disabled":false,"tableView":true,"modalEdit":false,"multiple":false,"dataSrc":"values","data":{"values":[{"label":"Credit 1","value":"credit1"},{"label":"Credit 2","value":"credit2"},{"label":"credit 3","value":"credit3"},{"label":"Credit 4","value":"credit4"}],"resource":"","json":"","url":"","custom":""},"dataType":"","idPath":"id","valueProperty":"","template":"<span>{{ item.label }}</span>","refreshOn":"","refreshOnBlur":"","clearOnRefresh":false,"searchEnabled":true,"selectThreshold":0.3,"readOnlyValue":false,"customOptions":{},"useExactSearch":false,"persistent":true,"protected":false,"dbIndex":false,"encrypted":false,"clearOnHide":true,"customDefaultValue":"","calculateValue":"","calculateServer":false,"allowCalculateOverride":false,"validateOn":"change","validate":{"required":false,"onlyAvailableItems":false,"customMessage":"","custom":"","customPrivate":false,"json":"","strictDateValidation":false,"multiple":false,"unique":false},"unique":false,"errorLabel":"","key":"slideSelect","tags":[],"properties":{},"customConditional":"","conditional":{"json":"","show":null,"when":null,"eq":""},"logic":[],"attributes":{},"overlay":{"style":"","page":"","left":"","top":"","width":"","height":""},"type":"slideSelect","indexeddb":{"filter":{}},"minSearch":0,"limit":100,"redrawOn":"","input":true,"lazyLoad":true,"authenticate":false,"ignoreCache":false,"fuseOptions":{"include":"score","threshold":0.3},"prefix":"","suffix":"","dataGridLabel":false,"showCharCount":false,"showWordCount":false,"allowMultipleMasks":false,"id":"ef0swj","defaultValue":null},{"autofocus":false,"input":true,"label":"Submit","tableView":false,"key":"submit","size":"md","leftIcon":"","rightIcon":"","block":false,"action":"submit","disableOnInvalid":false,"theme":"primary","type":"button","$$hashKey":"object:16","placeholder":"","prefix":"","customClass":"","suffix":"","multiple":false,"defaultValue":null,"protected":false,"unique":false,"persistent":false,"hidden":false,"clearOnHide":true,"refreshOn":"","redrawOn":"","modalEdit":false,"dataGridLabel":true,"labelPosition":"top","description":"","errorLabel":"","tooltip":"","hideLabel":false,"tabindex":"","disabled":false,"dbIndex":false,"customDefaultValue":"","calculateValue":"","calculateServer":false,"widget":{"type":"input"},"attributes":{},"validateOn":"change","validate":{"required":false,"custom":"","customPrivate":false,"strictDateValidation":false,"multiple":false,"unique":false},"conditional":{"show":null,"when":null,"eq":""},"overlay":{"style":"","left":"","top":"","width":"","height":""},"allowCalculateOverride":false,"encrypted":false,"showCharCount":false,"showWordCount":false,"properties":{},"allowMultipleMasks":false,"addons":[],"id":"ec63hsm"}],"display":"form","page":0}',
          createTime: 1640948603378,
          taskName: 'Select credit type',
        },
      ],
    },
  },
};

export const BusinessProcessMock = {
  taskWizard,
  continueWizard,
  list,
  getDetails,
};
