// SPDX-License-Identifier: MIT
pragma solidity 0.8.26;

import {Script, console} from "forge-std/Script.sol";
import {YieldVault} from "../src/YieldVault.sol";

contract DeployVault is Script {
    function run() external returns (YieldVault) {
        // Start recording the transaction (Simulated deployment)
        vm.startBroadcast();

        // Deploy the contract
        YieldVault vault = new YieldVault();
        console.log("YieldVault deployed to:", address(vault));

        // Stop recording
        vm.stopBroadcast();
        
        return vault;
    }
}