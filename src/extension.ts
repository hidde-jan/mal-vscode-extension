import * as path from 'path';
import * as vscode from 'vscode';
import {
    DocumentFormattingRequest,
    LanguageClient,
    LanguageClientOptions,
    ServerOptions
} from 'vscode-languageclient/node';

let client: LanguageClient;

export function activate(context: vscode.ExtensionContext) {

    const serverOptions: ServerOptions = {
        run: { command: "malls", args: ["--stdio"] },
        debug: { command: "malls", args: ["--stdio"] }
    };

    const clientOptions: LanguageClientOptions = {
        documentSelector: [{ scheme: "file", language: "mal" }],
        middleware: {
            // The client drops unknown formatting options, so the request is sent by hand to pass
            // the custom alignAssociations option (not part of the LSP spec) to the server
            provideDocumentFormattingEdits: async (document, options, token) => {
                const alignAssociations = vscode.workspace
                    .getConfiguration("mal", document)
                    .get<boolean>("format.alignAssociations", false);
                const result = await client.sendRequest(
                    DocumentFormattingRequest.type,
                    {
                        textDocument: client.code2ProtocolConverter.asTextDocumentIdentifier(document),
                        options: { tabSize: options.tabSize, insertSpaces: options.insertSpaces, alignAssociations }
                    },
                    token
                );
                return client.protocol2CodeConverter.asTextEdits(result, token);
            }
        }
    };

    client = new LanguageClient(
        "malLanguageServer",
        "MAL Language Server",
        serverOptions,
        clientOptions
    );

    // Register client so it's disposed on extension shutdown
    context.subscriptions.push(client);

    // Then start it
    client.start();
}

export function deactivate(): Thenable<void> | undefined {
    return client ? client.stop() : undefined;
}
