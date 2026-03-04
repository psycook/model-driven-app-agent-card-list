import { AgentCardGrid, IAgentCardGridProps } from "./AgentCardGrid";
import { IInputs, IOutputs } from "./generated/ManifestTypes";
import * as React from "react";

export class CardTable implements ComponentFramework.ReactControl<IInputs, IOutputs> {
    constructor() {
        // no-op
    }

    public init(
        context: ComponentFramework.Context<IInputs>,
        _notifyOutputChanged: () => void,
        _state: ComponentFramework.Dictionary
    ): void {
        // Notify the framework when the container is resized so allocatedWidth
        // stays current and the grid can reflow its column count.
        context.mode.trackContainerResize(true);
    }

    public updateView(context: ComponentFramework.Context<IInputs>): React.ReactElement {
        const dataset = context.parameters.sampleDataSet;

        const props: IAgentCardGridProps = {
            dataset,
            allocatedWidth: context.mode.allocatedWidth,
            hasMore: dataset.paging.hasNextPage,
            loadMore: () => dataset.paging.loadNextPage(),
            getResource: (path: string) => new Promise<string>((resolve, reject) => {
                context.resources.getResource(path, resolve, reject);
            }),
        };

        return React.createElement(AgentCardGrid, props);
    }

    public getOutputs(): IOutputs {
        return {};
    }

    public destroy(): void {
        // no-op
    }
}
