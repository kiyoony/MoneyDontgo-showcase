import{j as t,p as n,s as r,r as u}from"./theme-aYsoTmIm.js";import"./cashflow-sankey-BAJOIDfA.js";import{M as m,A as c,V as h,u as E,F as V,s as q,S as F}from"./components-_hkrLnbS.js";import{r as I}from"./iframe-BKRSonve.js";import{S as W}from"./app-symbol.web-pOSvVX53.js";import{a as N,c as $}from"./category-DOA_tZpg.js";import{M as G}from"./index-5VdpBEi-.js";import"./preload-helper-DhRmtqSx.js";import"./cancellation-B33q6obR.js";import"./index-a-CeIPCQ.js";function g(i,l){return l?$(i,l).map(a=>a.name).join(" > ")||"카테고리 선택":"미분류"}function K({categories:i,householdId:l,kind:a,value:p,onChange:d,allowEmpty:L=!1,emptyLabel:_,excludedIds:T=[],accessibilityLabel:O}){const[H,y]=I.useState(!1),[P,k]=I.useState(),S=I.useMemo(()=>N(i,l,a).filter(e=>!T.includes(e.id)),[i,T,l,a]),s=S.find(e=>e.id===P),z=S.filter(e=>(e.parentCategoryId??void 0)===P),M=e=>S.some(v=>v.parentCategoryId===e),D=()=>{k(void 0),y(!0)},R=e=>{d(e),y(!1)};return t.jsxs(t.Fragment,{children:[t.jsxs(m,{accessibilityRole:"button",accessibilityLabel:O,accessibilityState:{expanded:H},testID:O,style:({pressed:e})=>[o.trigger,e&&o.pressed],onPress:D,children:[t.jsx(c,{style:o.triggerText,children:p?g(i,p):_??"미분류"}),t.jsx(W,{name:{ios:"chevron.down",android:"expand_more",web:"expand_more"},tintColor:n.ink,size:20})]}),t.jsx(G,{visible:H,transparent:!0,animationType:"none",onRequestClose:()=>y(!1),children:t.jsx(h,{accessibilityViewIsModal:!0,style:o.backdrop,children:t.jsxs(h,{style:o.sheet,children:[t.jsxs(h,{style:o.header,children:[s?t.jsx(m,{accessibilityRole:"button",accessibilityLabel:"상위 분류로 돌아가기",style:({pressed:e})=>[o.back,e&&o.pressed],onPress:()=>k(s.parentCategoryId),children:t.jsx(c,{numberOfLines:1,style:o.backText,children:"뒤로"})}):t.jsx(h,{style:o.headerSpacer}),t.jsx(c,{style:o.title,children:s?.name??"카테고리 선택"}),t.jsx(m,{accessibilityRole:"button",accessibilityLabel:"카테고리 선택 닫기",style:({pressed:e})=>[o.close,e&&o.pressed],onPress:()=>y(!1),children:t.jsx(c,{style:o.closeText,children:"닫기"})})]}),t.jsx(c,{style:E.subtitle,children:s?`하위 분류를 고르거나 ${s.name} 전체로 기록할 수 있어요.`:"분류를 열어 하위 항목을 고르세요."}),t.jsxs(V,{style:o.options,contentContainerStyle:o.optionsContent,keyboardShouldPersistTaps:"handled",children:[z.map(e=>{const v=M(e.id);return t.jsxs(h,{style:o.optionRow,children:[t.jsxs(m,{accessibilityRole:"button",accessibilityLabel:`카테고리 ${g(i,e.id)}`,accessibilityState:{selected:p===e.id},style:({pressed:B})=>[o.option,B&&o.pressed],onPress:()=>R(e.id),children:[t.jsx(c,{style:E.value,children:e.name}),t.jsx(c,{style:o.optionMeta,children:g(i,e.id)})]}),v?t.jsx(m,{accessibilityRole:"button",accessibilityLabel:`${g(i,e.id)} 하위 분류 열기`,onPress:()=>k(e.id),style:({pressed:B})=>[o.childAction,B&&o.pressed],children:t.jsx(W,{name:{ios:"chevron.right",android:"chevron_right",web:"chevron_right"},tintColor:n.ink,size:20})}):null]},e.id)}),s?t.jsx(m,{accessibilityRole:"button",accessibilityLabel:`${s.name} 전체로 선택`,style:({pressed:e})=>[o.parentOption,e&&o.pressed],onPress:()=>R(s.id),children:t.jsxs(c,{style:o.parentOptionText,children:[s.name," 전체로 선택"]})}):null,L&&!s?t.jsx(m,{accessibilityRole:"button",accessibilityLabel:"미분류 선택",style:({pressed:e})=>[o.emptyOption,e&&o.pressed],onPress:()=>R(),children:t.jsx(c,{style:o.emptyOptionText,children:"미분류로 기록"})}):null]})]})})})]})}const o=q.create({trigger:{minHeight:48,flexDirection:"row",alignItems:"center",justifyContent:"space-between",paddingHorizontal:r.md,backgroundColor:n.background,borderRadius:u.sm,borderWidth:1,borderColor:n.border},triggerText:{color:n.ink,fontSize:16,flex:1},chevron:{color:n.ink,fontSize:20,fontWeight:"600"},backdrop:{flex:1,justifyContent:"flex-end",backgroundColor:"rgba(24, 33, 47, 0.35)"},sheet:{maxHeight:"88%",gap:r.sm,padding:r.lg,backgroundColor:n.surface,borderTopLeftRadius:u.md,borderTopRightRadius:u.md},header:{minHeight:48,flexDirection:"row",alignItems:"center",justifyContent:"space-between",gap:r.sm},headerSpacer:{width:64},title:{color:n.ink,fontSize:18,fontWeight:"700",flex:1,textAlign:"center"},back:{minHeight:44,justifyContent:"center",paddingHorizontal:r.sm,width:64},backText:{color:n.ink,fontWeight:"600"},close:{minHeight:44,justifyContent:"center",alignItems:"flex-end",paddingHorizontal:r.sm,width:64},closeText:{color:n.ink,fontWeight:"600"},options:{flexGrow:0},optionsContent:{gap:r.sm,paddingVertical:r.sm},optionRow:{flexDirection:"row",alignItems:"stretch",gap:r.xs},childAction:{width:48,alignItems:"center",justifyContent:"center",borderWidth:1,borderColor:n.border,borderRadius:u.sm},option:{flex:1,minWidth:0,minHeight:56,justifyContent:"center",gap:3,paddingHorizontal:r.md,borderWidth:1,borderColor:n.border,borderRadius:u.sm,backgroundColor:n.background},optionMeta:{color:n.muted,fontSize:13,fontWeight:"700"},parentOption:{minHeight:48,alignItems:"center",justifyContent:"center",marginTop:r.sm,borderRadius:u.sm,backgroundColor:n.primarySoft},parentOptionText:{color:n.ink,fontWeight:"700"},emptyOption:{minHeight:44,alignItems:"center",justifyContent:"center",marginTop:r.md},emptyOptionText:{color:n.muted,fontWeight:"700"},pressed:{opacity:.76}}),{expect:w,fn:U,screen:j,waitFor:A}=__STORYBOOK_MODULE_TEST__,Y=[{id:"food",householdId:"local-default",name:"식비",kind:"expense",color:"#B94A48",archived:!1,sortOrder:1},{id:"food-dining",householdId:"local-default",name:"외식",kind:"expense",color:"#B94A48",parentCategoryId:"food",archived:!1,sortOrder:1},{id:"food-groceries",householdId:"local-default",name:"장보기",kind:"expense",color:"#B94A48",parentCategoryId:"food",archived:!1,sortOrder:2},{id:"transport",householdId:"local-default",name:"교통",kind:"expense",color:"#B77A2C",archived:!1,sortOrder:2}],re={title:"Components/CategoryPicker",component:K,decorators:[i=>t.jsx(F,{children:t.jsx(i,{})})],args:{categories:Y,householdId:"local-default",kind:"expense",value:void 0,onChange:U(),allowEmpty:!0,emptyLabel:"모든 분류 보기",excludedIds:[],accessibilityLabel:"스토리 분류 선택"},argTypes:{categories:{control:"object"},householdId:{control:"text"},kind:{control:"select",options:["expense","income"]},value:{control:"text"},onChange:{control:!1},allowEmpty:{control:"boolean"},emptyLabel:{control:"text"},excludedIds:{control:"object"},accessibilityLabel:{control:"text"}}},b={},f={args:{value:"food-dining"}},x={play:async({args:i,canvas:l,userEvent:a})=>{await a.click(l.getByRole("button",{name:"스토리 분류 선택"})),await a.click(await j.findByRole("button",{name:"식비 하위 분류 열기"})),await a.click(j.getByRole("button",{name:"카테고리 식비 > 외식"})),await w(i.onChange).toHaveBeenCalledWith("food-dining"),await A(()=>w(document.querySelector('[aria-modal="true"]')).toBeNull())}},C={play:async({args:i,canvas:l,userEvent:a})=>{await a.click(l.getByRole("button",{name:"스토리 분류 선택"}));const p=await j.findByRole("button",{name:"식비 하위 분류 열기"});for(let d=p.parentElement;d&&d!==document.body;d=d.parentElement)getComputedStyle(d).animationName!=="none"&&(d.style.animation="none");await a.click(p),await a.click(j.getByRole("button",{name:"카테고리 식비 > 외식"})),await w(i.onChange).toHaveBeenCalledWith("food-dining"),await A(()=>w(document.querySelector('[aria-modal="true"]')).toBeNull())}};b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:"{}",...b.parameters?.docs?.source}}};f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: {
    value: 'food-dining'
  }
}`,...f.parameters?.docs?.source}}};x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  play: async ({
    args,
    canvas,
    userEvent
  }) => {
    await userEvent.click(canvas.getByRole('button', {
      name: '스토리 분류 선택'
    }));
    await userEvent.click(await screen.findByRole('button', {
      name: '식비 하위 분류 열기'
    }));
    await userEvent.click(screen.getByRole('button', {
      name: '카테고리 식비 > 외식'
    }));
    await expect(args.onChange).toHaveBeenCalledWith('food-dining');
    await waitFor(() => expect(document.querySelector('[aria-modal="true"]')).toBeNull());
  }
}`,...x.parameters?.docs?.source}}};C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  play: async ({
    args,
    canvas,
    userEvent
  }) => {
    await userEvent.click(canvas.getByRole('button', {
      name: '스토리 분류 선택'
    }));
    const openChild = await screen.findByRole('button', {
      name: '식비 하위 분류 열기'
    });
    // Simulate interrupted/disabled CSS motion: dismissal must not require animationend.
    for (let element = openChild.parentElement; element && element !== document.body; element = element.parentElement) {
      if (getComputedStyle(element).animationName !== 'none') element.style.animation = 'none';
    }
    await userEvent.click(openChild);
    await userEvent.click(screen.getByRole('button', {
      name: '카테고리 식비 > 외식'
    }));
    await expect(args.onChange).toHaveBeenCalledWith('food-dining');
    await waitFor(() => expect(document.querySelector('[aria-modal="true"]')).toBeNull());
  }
}`,...C.parameters?.docs?.source}}};const se=["Playground","Selected","DrillInAndSelect","InterruptedAnimation"];export{x as DrillInAndSelect,C as InterruptedAnimation,b as Playground,f as Selected,se as __namedExportsOrder,re as default};
