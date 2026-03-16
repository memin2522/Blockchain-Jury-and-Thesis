const ethers = require("ethers");
const contractJson = require("../contracts/Thesis.json");

const abi = contractJson.abi;
const RPC_URL = "http://127.0.0.1:8545";
const CONTRACT_ADDRESS = "0x2139B5Baf855EEE55Cdb5F19dF50583585581EaD";

async function getContract() {

    const provider = new ethers.JsonRpcProvider(RPC_URL);
    const signer = await provider.getSigner(0);
    const contract = new ethers.Contract(
        CONTRACT_ADDRESS,
        abi,
        signer
    );
    return contract;
}

module.exports = { getContract };

