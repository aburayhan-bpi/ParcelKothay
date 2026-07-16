async function testCainiao(trackingNumber) {
    const res = await fetch(`https://global.cainiao.com/global/detail.json?mailNos=${trackingNumber}`);
    const data = await res.json();
    console.log(JSON.stringify(data, null, 2));
}
testCainiao("BR005659890MG");
