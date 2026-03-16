

async function deployContract() {
  const provider = new ethers.providers.Web3Provider(web3Provider);
  const signer = provider.getSigner(0);


  try {
    const network = await provider.getNetwork();
    console.log("Connecting to network :", network.name, "Chain ID:", network.chainId);

    const address = await signer.getAddress();
    console.log("Account used:", address);
  } catch (e) {
    console.error("Error connecting to network:", e);
    return;
  }

  const contractName = "Thesis";
  console.log(`deploying ${contractName}`)
  const artifactsPath = `browser/artifacts/${contractName}.json` 

  const metadata = JSON.parse(await remix.call('fileManager', 'getFile', artifactsPath))
  const factory = new ethers.ContractFactory(metadata.abi, metadata.data.bytecode.object, signer)
  const contract = await factory.deploy()
  console.log("Tx send, hash:", contract.deployTransaction.hash);
  await contract.deployed();
  console.log("Contrato deployed in:", contract.address);


  
}

deployContract().catch((error) => {
  console.error("Error en el deploy:", error);
});