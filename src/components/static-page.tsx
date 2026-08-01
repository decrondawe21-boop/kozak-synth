export function StaticPage({kicker,title,intro,children}:{kicker:string;title:string;intro:string;children:React.ReactNode}){
 return <main><header className="page-hero"><p className="section-label">{kicker}</p><h1>{title}</h1><p>{intro}</p></header><section className="content-page"><article>{children}</article></section></main>;
}
