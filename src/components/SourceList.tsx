type Source = {
    source_document: string;
    section_title: string;
    collection: string;
};

type Props = {
    sources: Source[];
};

export default function SourceList(
    { sources }: Props
) {

    return (
        <div className="mt-4">

            <h3
                className="
                    font-bold
                    mb-2
                "
            >
                Sources
            </h3>

            {sources.map(
                (source, index) => (

                    <div
                        key={index}
                        className="
                            border
                            p-2
                            mb-2
                            rounded
                        "
                    >
                        <div>
                            <b>
                                {source.source_document}
                            </b>
                        </div>

                        <div>
                            {source.section_title}
                        </div>

                        <div>
                            Collection:
                            {" "}
                            {source.collection}
                        </div>

                    </div>
                )
            )}

        </div>
    );
}